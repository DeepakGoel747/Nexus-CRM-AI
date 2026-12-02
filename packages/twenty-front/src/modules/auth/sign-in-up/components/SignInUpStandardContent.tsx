import { Logo } from '@/auth/components/Logo';
import { FooterNote } from '@/auth/sign-in-up/components/FooterNote';
import { NexusAuthContext } from '@/auth/sign-in-up/NexusAuthContext';
import { WorkspaceSelectionFooter } from '@/auth/sign-in-up/components/WorkspaceSelectionFooter';
import { SignInUpStep } from '@/auth/states/signInUpStepState';
import { styled } from '@linaria/react';
import { type JSX, useState } from 'react';
import { AppPath } from 'twenty-shared/types';
import { themeCssVariables } from 'twenty-ui/theme';
import { type PublicWorkspaceData } from '~/generated-metadata/graphql';

const StyledPage = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1 0 auto;
  min-height: 100%;
  width: 100%;
  background: ${themeCssVariables.background.primary};
  font-family: 'Plus Jakarta Sans', Inter, sans-serif;
  padding: 24px 32px 16px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

const StyledHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  width: 100%;
  max-width: 1200px;
  min-height: 40px;
  gap: 16px;
`;

const StyledBackLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  color: ${themeCssVariables.font.color.secondary};

  &:hover {
    color: ${themeCssVariables.font.color.primary};
  }
`;

const StyledBackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  color: ${themeCssVariables.font.color.secondary};

  &:hover {
    color: ${themeCssVariables.font.color.primary};
  }
`;

const StyledBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
`;

const StyledBrandIcon = styled.img`
  width: 36px;
  height: 36px;
  object-fit: contain;
  border-radius: 8px;
`;

const StyledBrandName = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: ${themeCssVariables.font.color.primary};
`;

const StyledBrandSubtitle = styled.div`
  font-size: 10px;
  color: ${themeCssVariables.font.color.secondary};
`;

const StyledMain = styled.main`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 0 auto;
  width: 100%;
  padding: 24px 0;
`;

const StyledCard = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 448px;
  padding: 28px 32px;
  background: ${themeCssVariables.background.secondary};
  border: 1px solid ${themeCssVariables.border.color.medium};
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);

  @media (max-width: 480px) {
    padding: 20px;
  }
`;

const StyledTabs = styled.div`
  display: flex;
  width: 100%;
  padding: 4px;
  gap: 4px;
  box-sizing: border-box;
  border-radius: 10px;
  background: ${themeCssVariables.background.primary};
  border: 1px solid ${themeCssVariables.border.color.medium};
  margin-bottom: 12px;
`;

const StyledTab = styled.button`
  flex: 1;
  padding: 11px 8px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: ${themeCssVariables.font.color.secondary};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;

  &[aria-pressed='true'] {
    background: ${themeCssVariables.background.secondary};
    color: ${themeCssVariables.font.color.primary};
    border-color: ${themeCssVariables.border.color.medium};
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  }

  &:hover {
    color: ${themeCssVariables.font.color.primary};
  }
`;

const StyledTitle = styled.h1`
  margin: 12px 0 8px;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.6px;
  text-align: center;
  color: ${themeCssVariables.font.color.primary};
`;

const StyledDescription = styled.p`
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.6;
  text-align: center;
  color: ${themeCssVariables.font.color.secondary};
`;

const StyledFormContainer = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  margin-bottom: 8px;
  margin-top: 12px;
  min-width: 0;
  width: 100%;
`;

const StyledFooter = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 20px;
  padding: 12px 0 0;
  font-size: 11px;
  color: ${themeCssVariables.font.color.secondary};
`;

type SignInUpStandardContentProps = {
  workspacePublicData: PublicWorkspaceData | null;
  signInUpForm: JSX.Element | null;
  signInUpStep: SignInUpStep;
  title: string;
  onClickOnLogo: () => void;
  onBackToEmail: () => void;
};

export const SignInUpStandardContent = ({
  workspacePublicData,
  signInUpForm,
  signInUpStep,
  title,
  onClickOnLogo,
  onBackToEmail,
}: SignInUpStandardContentProps) => {
  const [tab, setTab] = useState<'register' | 'login'>(() =>
    new URLSearchParams(window.location.search).get('nexusMode') === 'login'
      ? 'login'
      : 'register',
  );

  const isInitialStep =
    signInUpStep === SignInUpStep.Init ||
    signInUpStep === SignInUpStep.Email;

  const isPasswordStep =
    signInUpStep === SignInUpStep.Password;

  const pageTitle =
    isInitialStep && !workspacePublicData
      ? tab === 'register'
        ? 'Create Your Workspace'
        : 'Welcome Back to Nexus'
      : isPasswordStep && !workspacePublicData
        ? tab === 'register'
          ? 'Create Your Password'
          : 'Welcome Back to Nexus'
        : title;

  return (
    <StyledPage>
      <StyledHeader>
        {isPasswordStep ? (
          <StyledBackButton
            type="button"
            onClick={onBackToEmail}
          >
            {'\u2190'} Back to{' '}
            {workspacePublicData || tab === 'login'
              ? 'Sign In'
              : 'Sign Up'}
          </StyledBackButton>
        ) : (
          <StyledBackLink href="http://localhost:3001/">
            {'\u2190'} Back to website
          </StyledBackLink>
        )}

        <StyledBrand>
          <StyledBrandIcon
            src="/images/nexus-logo.svg"
            alt="Nexus"
          />

          <div>
            <StyledBrandName>Nexus CRM</StyledBrandName>

            <StyledBrandSubtitle>
              Open-Source Workspace
            </StyledBrandSubtitle>
          </div>
        </StyledBrand>
      </StyledHeader>

      <StyledMain>
        <StyledCard>
          {isInitialStep && !workspacePublicData && (
            <StyledTabs>
              <StyledTab
                type="button"
                aria-pressed={tab === 'register'}
                onClick={() => setTab('register')}
              >
                Create New Workspace
              </StyledTab>

              <StyledTab
                type="button"
                aria-pressed={tab === 'login'}
                onClick={() => setTab('login')}
              >
                Sign In
              </StyledTab>
            </StyledTabs>
          )}

          {workspacePublicData?.logo && (
            <Logo
              secondaryLogo={workspacePublicData.logo}
              placeholder={workspacePublicData.displayName}
              onClick={onClickOnLogo}
              to={AppPath.SignInUp}
            />
          )}

          <StyledTitle>{pageTitle}</StyledTitle>

          {isInitialStep && (
            <StyledDescription>
              {workspacePublicData
                ? 'Sign in to access your workspace.'
                : tab === 'register'
                  ? 'Create your own secure CRM workspace.'
                  : 'Sign in to manage your Nexus CRM workspace.'}
            </StyledDescription>
          )}

          <StyledFormContainer>
            <NexusAuthContext.Provider
              value={workspacePublicData ? null : { mode: tab }}
            >
              {signInUpForm}
            </NexusAuthContext.Provider>
          </StyledFormContainer>

          {signInUpStep === SignInUpStep.WorkspaceSelection && (
            <WorkspaceSelectionFooter />
          )}

          {![
            SignInUpStep.Password,
            SignInUpStep.TwoFactorAuthenticationProvision,
            SignInUpStep.TwoFactorAuthenticationVerification,
            SignInUpStep.TwoFactorAuthenticationRecovery,
            SignInUpStep.WorkspaceSelection,
            SignInUpStep.WorkspaceCreation,
          ].includes(signInUpStep) && <FooterNote />}
        </StyledCard>
      </StyledMain>

      <StyledFooter>
        <span>Workspace Isolation</span>
        <span>Secure Authentication</span>
        <span>Open-Source CRM</span>
      </StyledFooter>
    </StyledPage>
  );
};