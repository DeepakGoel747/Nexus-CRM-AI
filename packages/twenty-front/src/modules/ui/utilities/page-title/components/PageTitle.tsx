import { Helmet } from '@dr.pogodin/react-helmet';
import { useLocation } from 'react-router-dom';
import { AppPath } from 'twenty-shared/types';

import { useWorkspaceSurface } from '@/ui/layout/hooks/useWorkspaceSurface';

type PageTitleProps = {
  title: string;
};

const BRAND_NAME = 'Nexus CRM';

export const PageTitle = (props: PageTitleProps) => {
  const workspaceSurface = useWorkspaceSurface();
  const { pathname, search } = useLocation();

  if (workspaceSurface.type === 'side-panel') {
    return null;
  }

  let pageTitle = props.title.trim();

  if (pathname === AppPath.SignInUp) {
    const mode = new URLSearchParams(search).get('nexusMode');

    if (mode === 'login') {
      pageTitle = 'Sign In';
    } else if (mode === 'register') {
      pageTitle = 'Create Account';
    }
  }

  pageTitle = pageTitle
    .replace(/\s*[|–-]\s*Twenty$/i, '')
    .trim();

  const browserTitle =
    !pageTitle || pageTitle === BRAND_NAME
      ? BRAND_NAME
      : `${pageTitle} – ${BRAND_NAME}`;

  return (
    <Helmet>
      <title>{browserTitle}</title>
    </Helmet>
  );
};