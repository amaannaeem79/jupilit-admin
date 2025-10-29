import { useTranslation } from 'react-i18next';

import { Label } from 'src/components/label';
import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name: string) => <SvgColor src={`/assets/icons/navbar/${name}.svg`} />;

export type NavItem = {
  title: string;
  path: string;
  icon: React.ReactNode;
  info?: React.ReactNode;
};

export const useNavData = () => {
  const { t } = useTranslation();

  return [
    {
      title: t('nav.dashboard'),
      path: '/',
      icon: icon('ic-analytics'),
    },
    {
      title: t('nav.users'),
      path: '/users',
      icon: icon('ic-user'),
    },
    {
      title: t('nav.stories'),
      path: '/stories',
      icon: icon('ic-blog'),
    },
    {
      title: t('nav.achievements'),
      path: '/achievements',
      icon: icon('ic-lock'),
    },
    {
      title: t('nav.announcements'),
      path: '/announcements',
      icon: icon('ic-disabled'),
    },
  ];
};
