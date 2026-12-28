import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { Navigate, useLocation, useSearchParams } from "react-router";
import { PublicPage } from "@/components/shared/public-page/public-page";
import { useSession } from "@/features/session/session-context";
import { getReturnAddress } from "@/features/session/session.utils";
import { SignInForm } from "@/features/session/sign-in-form/sign-in-form";

export function SignInPage() {
  const { state } = useSession();
  const [query] = useSearchParams();
  const { state: navigation } = useLocation();

  if (state.status === "signed-in") {
    return <Navigate to={getReturnAddress(query.get("returnTo"), window.location.origin)} replace />;
  }

  return (
    <PublicPage title="Sign in">
      {state.status === "signed-out" && state.hasEnded && (
        <Alert role="status" variant="info">
          <AlertDescription>Your session ended. Sign in to continue.</AlertDescription>
        </Alert>
      )}
      {navigation?.isPasswordSet && (
        <Alert role="status" variant="success">
          <AlertDescription>Your password is set. Sign in with it.</AlertDescription>
        </Alert>
      )}
      <SignInForm />
    </PublicPage>
  );
}
