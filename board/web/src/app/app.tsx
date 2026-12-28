import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { SessionProvider } from "@/features/session/session-provider";
import { AdministrationPage } from "./administration-page/administration-page";
import { AppLayout } from "./app-layout/app-layout";
import { ItemPage } from "./item-page/item-page";
import { NotFoundPage } from "./not-found-page/not-found-page";
import { RequireRole } from "./require-role/require-role";
import { RequireSession } from "./require-session/require-session";
import { SetPasswordPage } from "./set-password-page/set-password-page";
import { SignInPage } from "./sign-in-page/sign-in-page";
import { WorkPage } from "./work-page/work-page";

export function App() {
  return (
    <BrowserRouter>
      <SessionProvider>
        <Routes>
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/set-password" element={<SetPasswordPage />} />
          <Route element={<RequireSession />}>
            <Route element={<AppLayout />}>
              <Route index element={<Navigate to="/work" replace />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/items/:key" element={<ItemPage />} />
              <Route element={<RequireRole minimum="admin" />}>
                <Route path="/administration" element={<AdministrationPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </SessionProvider>
    </BrowserRouter>
  );
}
