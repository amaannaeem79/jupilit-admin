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
      path: '/admin',
      icon: icon('ic-analytics'),
    },
    {
      title: t('nav.users'),
      path: '/admin/users',
      icon: icon('ic-user'),
    },
    {
      title: t('nav.stories'),
      path: '/admin/stories',
      icon: icon('ic-blog'),
    },
    {
      title: t('nav.achievements'),
      path: '/admin/achievements',
      icon: icon('ic-lock'),
    },
    {
      title: t('nav.announcements'),
      path: '/admin/announcements',
      icon: icon('ic-disabled'),
    },
  ];
};
