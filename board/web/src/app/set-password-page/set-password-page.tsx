import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { PublicPage } from "@/components/shared/public-page/public-page";
import { SetPasswordForm } from "@/features/session/set-password-form/set-password-form";

export function SetPasswordPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(null);
  const tokenOfAddress = new URLSearchParams(hash.slice(1)).get("token");

  if (tokenOfAddress && tokenOfAddress !== token) {
    setToken(tokenOfAddress);
  }

  // Takes the token out of the address, so it stays out of the history, a screenshot, and a copied link.
  useEffect(() => {
    if (tokenOfAddress) {
      void navigate("/set-password", { replace: true });
    }
  }, [tokenOfAddress, navigate]);

  return (
    <PublicPage title="Set your password">
      {token ? (
        <SetPasswordForm
          key={token}
          token={token}
          onPasswordSet={() => void navigate("/sign-in", { replace: true, state: { isPasswordSet: true } })}
        />
      ) : (
        <Alert role="status" variant="info">
          <AlertDescription>
            Open the link that the administrator sent you. If you reloaded this page, open the link again.
          </AlertDescription>
        </Alert>
      )}
    </PublicPage>
  );
}
