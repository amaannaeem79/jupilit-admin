# Type Synchronization System

## Quick Start

### Sync Types from Backend

```bash
./sync-types.sh
```

This copies all type definitions from `jupilit-backend` to `jupilit-admin/src/shared/backend-types.ts`.

## Files

- **`src/shared/backend-types.ts`** - Synced backend types (auto-generated)
- **`src/types/user.types.ts`** - Re-exports shared types + frontend extensions
- **`sync-types.sh`** - Sync script
- **`TYPE_SYNC_GUIDE.md`** - Complete documentation

## When to Sync

Run `./sync-types.sh` when:
- Backend user model changes
- Backend DTOs are updated
- Backend enums are modified
- After pulling backend changes

## Usage in Code

```typescript
// Import types
import { User, UserRole, UserStatus } from 'src/types/user.types';

// Use enums (not strings!)
const user: User = {
  role: UserRole.ADMIN,      // ✅ Correct
  status: UserStatus.ACTIVE,  // ✅ Correct
  // ...
};

// ❌ Wrong - don't use strings
const role = 'admin';
const status = 'active';
```

## Package.json Script (Optional)

Add to `package.json`:

```json
{
  "scripts": {
    "sync-types": "./sync-types.sh"
  }
}
```

Then use:
```bash
npm run sync-types
```

## Documentation

See **`TYPE_SYNC_GUIDE.md`** for complete documentation including:
- Architecture overview
- Detailed usage instructions
- Best practices
- Troubleshooting guide
- Migration checklist

## Support

If you encounter issues:
1. Check `TYPE_SYNC_GUIDE.md`
2. Run `./sync-types.sh` to resync
3. Verify backend types are correct
4. Check for TypeScript errors

---

**Last Updated:** 2024-01-07
