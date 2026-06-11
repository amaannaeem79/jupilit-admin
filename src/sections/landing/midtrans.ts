// ----------------------------------------------------------------------
// Midtrans Snap checkout helper for the landing page (website-only, no login).
//
// Flow:
//   1. POST /payments/midtrans/transaction { email, name } -> { orderId, token }
//   2. window.snap.pay(token, callbacks) opens the Snap popup
//   3. On success, GET /payments/midtrans/status/:orderId confirms the payment
//      server-to-server (so we never trust the browser's word for it).
//
// The client key + sandbox/production switch come from appConfig.midtrans,
// driven by VITE_MIDTRANS_CLIENT_KEY / VITE_MIDTRANS_IS_PRODUCTION.
// ----------------------------------------------------------------------

import { appConfig } from 'src/config/app.config';
import { apiService } from 'src/services/api.service';

type SnapResult = Record<string, any>;

type SnapCallbacks = {
  onSuccess?: (result: SnapResult) => void;
  onPending?: (result: SnapResult) => void;
  onError?: (result: SnapResult) => void;
  onClose?: () => void;
};

declare global {
  interface Window {
    snap?: {
      pay: (token: string, callbacks?: SnapCallbacks) => void;
    };
  }
}

type CreateTransactionResponse = {
  orderId: string;
  token: string;
  redirectUrl: string;
  clientKey: string;
  isProduction: boolean;
};

export type PaymentStatusResponse = {
  orderId: string;
  status: string;
  paid: boolean;
  premiumGranted: boolean;
};

let snapLoader: Promise<void> | null = null;

// Inject Snap.js once, tagging it with the public client key.
function loadSnap(): Promise<void> {
  if (window.snap) return Promise.resolve();
  if (snapLoader) return snapLoader;

  const { clientKey, snapScriptUrl } = appConfig.midtrans;
  if (!clientKey) {
    return Promise.reject(
      new Error('Midtrans client key is not set (VITE_MIDTRANS_CLIENT_KEY).')
    );
  }

  snapLoader = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = snapScriptUrl;
    script.setAttribute('data-client-key', clientKey);
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      snapLoader = null;
      reject(new Error('Failed to load Midtrans Snap.js'));
    };
    document.body.appendChild(script);
  });

  return snapLoader;
}

export async function createPremiumTransaction(
  email: string,
  name?: string
): Promise<CreateTransactionResponse> {
  return apiService.post<CreateTransactionResponse>(
    '/payments/midtrans/transaction',
    { email, name }
  );
}

export async function confirmPaymentStatus(
  orderId: string
): Promise<PaymentStatusResponse> {
  return apiService.get<PaymentStatusResponse>(
    `/payments/midtrans/status/${encodeURIComponent(orderId)}`
  );
}

/**
 * Run the full premium checkout. Resolves after the Snap popup closes with the
 * final state. Callers can show a confirmation message based on the result.
 */
export async function startPremiumCheckout(
  email: string,
  name: string | undefined
): Promise<{ orderId: string; outcome: 'success' | 'pending' | 'error' | 'closed' }> {
  await loadSnap();
  const { orderId, token } = await createPremiumTransaction(email, name);

  return new Promise((resolve) => {
    let settled = false;
    const finish = (outcome: 'success' | 'pending' | 'error' | 'closed') => {
      if (settled) return;
      settled = true;
      resolve({ orderId, outcome });
    };

    window.snap!.pay(token, {
      onSuccess: () => finish('success'),
      onPending: () => finish('pending'),
      onError: () => finish('error'),
      onClose: () => finish('closed'),
    });
  });
}
