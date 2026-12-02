import { SettingsCard } from '@/settings/components/SettingsCard';
import { SettingsPageContainer } from '@/settings/components/SettingsPageContainer';
import { SettingsLabContent } from '@/settings/lab/components/SettingsLabContent';
import { SettingsPageLayout } from '@/settings/components/layout/SettingsPageLayout';
import { styled } from '@linaria/react';
import { Section } from 'twenty-ui/components/layout';
import {
  IconBrandX,
  IconTransform,
  type IconComponent,
} from 'twenty-ui/icon';
import { useIcons } from 'twenty-ui/icon/provider';
import { SettingsPath } from 'twenty-shared/types';
import { getSettingsPath } from 'twenty-shared/utils';
import {
  MOBILE_VIEWPORT,
  useTheme,
  themeCssVariables,
} from 'twenty-ui/theme';
import { useLingui } from '@lingui/react/macro';

const StyledHero = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 40px 24px;
  text-align: center;
  background: ${themeCssVariables.background.secondary};
  border: 1px solid ${themeCssVariables.border.color.medium};
  border-radius: 12px;
`;

const StyledLogo = styled.img`
  width: 64px;
  height: 64px;
  object-fit: contain;
  border-radius: 12px;
`;

const StyledTitle = styled.h1`
  margin: 0;
  font-size: 26px;
  font-weight: 600;
  color: ${themeCssVariables.font.color.primary};
`;

const StyledDescription = styled.p`
  margin: 0;
  max-width: 420px;
  font-size: 14px;
  line-height: 1.6;
  color: ${themeCssVariables.font.color.secondary};
`;

const StyledCardsGrid = styled.div`
  display: grid;
  gap: ${themeCssVariables.spacing[2]};
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (max-width: ${MOBILE_VIEWPORT}px) {
    grid-template-columns: 1fr;
  }
`;

const StyledFeaturesContent = styled.div`
  display: grid;
  gap: ${themeCssVariables.spacing[4]};
`;

type SettingsCommunityLink = {
  href: string;
  Icon: IconComponent;
  iconColor: string;
  cardTitle: string;
};

export const SettingsCommunity = () => {
  const { t } = useLingui();
  const theme = useTheme();
  const { getIcon } = useIcons();

  const IconBrandDiscord = getIcon('IconBrandDiscord');
  const IconBrandGithub = getIcon('IconBrandGithub');

  const socialLinks: SettingsCommunityLink[] = [
    {
      href: 'https://github.com/DeepakGoel747/Nexus-crm-v2',
      Icon: IconBrandGithub,
      iconColor: themeCssVariables.font.color.primary,
      cardTitle: t`Nexus on GitHub`,
    },
    {
      href: 'http://localhost:3001/#docs',
      Icon: IconTransform,
      iconColor: themeCssVariables.font.color.primary,
      cardTitle: t`Nexus Documentation`,
    },
  ];

  const upstreamLinks: SettingsCommunityLink[] = [
    {
      href: 'https://discord.com/invite/cx5n4Jzs57',
      Icon: IconBrandDiscord,
      iconColor: themeCssVariables.color.blue9,
      cardTitle: t`Twenty Discord`,
    },
    {
      href: 'https://x.com/twentycrm',
      Icon: IconBrandX,
      iconColor: themeCssVariables.font.color.primary,
      cardTitle: t`Twenty on X`,
    },
  ];

  return (
    <SettingsPageLayout
      title={t`Community`}
      links={[
        {
          children: t`Other`,
          href: getSettingsPath(SettingsPath.Community),
        },
        { children: t`Community` },
      ]}
    >
      <SettingsPageContainer>
        <Section.Root>
          <StyledHero>
            <StyledLogo
              src="/images/nexus-logo.svg"
              alt="Nexus CRM"
            />

            <StyledTitle>
              Nexus CRM Community
            </StyledTitle>

            <StyledDescription>
              Build better customer relationships with
              an open-source CRM. Explore the project,
              discover features, and contribute to its
              development.
            </StyledDescription>
          </StyledHero>
        </Section.Root>

        <Section.Root>
          <Section.Header
            title={t`Explore Nexus`}
            description={t`Discover the project and learn how to use Nexus CRM.`}
          />

          <StyledCardsGrid>
            {socialLinks.map(
              ({ href, Icon, iconColor, cardTitle }) => (
                <SettingsCard
                  key={href}
                  href={href}
                  Icon={
                    <Icon
                      size={theme.icon.size.md}
                      stroke={theme.icon.stroke.sm}
                    />
                  }
                  iconColor={iconColor}
                  title={cardTitle}
                />
              ),
            )}
          </StyledCardsGrid>
        </Section.Root>

        <Section.Root>
          <Section.Header
            title={t`Features`}
            description={t`Explore experimental features. Some features are still in beta and may change.`}
          />

          <StyledFeaturesContent>
            <SettingsLabContent />

            <SettingsCard
              href="http://localhost:3001/#changelog"
              Icon={
                <IconTransform
                  size={theme.icon.size.md}
                  stroke={theme.icon.stroke.sm}
                />
              }
              title={t`Nexus Changelog`}
            />
          </StyledFeaturesContent>
        </Section.Root>

        <Section.Root>
          <Section.Header
            title={t`Open-source foundation`}
            description={t`Nexus CRM is built on the Twenty open-source CRM project. Explore the upstream project and its community.`}
          />

          <StyledCardsGrid>
            {upstreamLinks.map(
              ({ href, Icon, iconColor, cardTitle }) => (
                <SettingsCard
                  key={href}
                  href={href}
                  Icon={
                    <Icon
                      size={theme.icon.size.md}
                      stroke={theme.icon.stroke.sm}
                    />
                  }
                  iconColor={iconColor}
                  title={cardTitle}
                />
              ),
            )}

            <SettingsCard
              href="https://github.com/twentyhq/twenty"
              Icon={
                <IconBrandGithub
                  size={theme.icon.size.md}
                  stroke={theme.icon.stroke.sm}
                />
              }
              title={t`Twenty Source Code`}
            />

            <SettingsCard
              href="https://twenty.com/releases"
              Icon={
                <IconTransform
                  size={theme.icon.size.md}
                  stroke={theme.icon.stroke.sm}
                />
              }
              title={t`Upstream Releases`}
            />
          </StyledCardsGrid>
        </Section.Root>
      </SettingsPageContainer>
    </SettingsPageLayout>
  );
};