import { isAppEffectRedirectEnabledState } from '@/auth/states/isAppEffectRedirectEnabledState';
import { useMarkSessionActive } from '@/auth/hooks/useMarkSessionActive';
import { useAuth } from '@/auth/hooks/useAuth';
import { useLoadCurrentUser } from '@/users/hooks/useLoadCurrentUser';
import { useSetAtomState } from '@/ui/utilities/state/jotai/hooks/useSetAtomState';
import { useMutation } from '@apollo/client/react';
import { t } from '@lingui/core/macro';
import { useCallback } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { doNotTranslate } from 'twenty-shared/i18n';
import { useToast } from 'twenty-ui/components/feedback';
import { GetAuthTokensFromSsoExchangeTokenDocument } from '~/generated-metadata/graphql';
import { logError } from '~/utils/logError';

export const useRedeemSsoExchangeToken = () => {
  const { enqueueToast } = useToast();

  const markSessionActive = useMarkSessionActive();

  const { loadCurrentUser } = useLoadCurrentUser();

  const { navigateAfterMultiWorkspaceSignInUp } = useAuth();

  const setIsAppEffectRedirectEnabled = useSetAtomState(
    isAppEffectRedirectEnabledState,
  );

  const [getAuthTokensFromSsoExchangeToken] = useMutation(
    GetAuthTokensFromSsoExchangeTokenDocument,
  );

  const redeemSsoExchangeToken = useCallback(
    async (ssoExchangeToken: string) => {
      setIsAppEffectRedirectEnabled(false);

      try {
        const { data, error } =
          await getAuthTokensFromSsoExchangeToken({
            variables: { ssoExchangeToken },
          });

        if (error) {
          throw error;
        }

        if (!isDefined(data?.getAuthTokensFromSSOExchangeToken)) {
          throw new Error(
            doNotTranslate(
              'No getAuthTokensFromSSOExchangeToken result',
            ),
          );
        }

        markSessionActive();

        const { user } = await loadCurrentUser();

        await navigateAfterMultiWorkspaceSignInUp(
          user.availableWorkspaces,
          user.email,
        );
      } catch (error: unknown) {
        logError(error);

        enqueueToast({
          status: 'error',
          children: t`Authentication failed`,
        });
      } finally {
        setIsAppEffectRedirectEnabled(true);
      }
    },
    [
      getAuthTokensFromSsoExchangeToken,
      markSessionActive,
      loadCurrentUser,
      navigateAfterMultiWorkspaceSignInUp,
      setIsAppEffectRedirectEnabled,
      enqueueToast,
    ],
  );

  return { redeemSsoExchangeToken };
};