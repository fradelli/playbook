import { Card, CardContent, CardHeader, CardTitle } from "@fradelli/ui/card";
import type { ReactNode } from "react";

/** The layout of the pages that open without a session. */
export function PublicPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="grid min-h-svh place-items-center px-4 py-8">
      <title>{`${title} · Fradelli board`}</title>
      <div className="grid w-full max-w-sm gap-6">
        <img src="/fradelli-symbol-white.svg" alt="Fradelli board" width="48" height="48" className="mx-auto" />
        <Card>
          <CardHeader>
            <CardTitle asChild>
              <h1>{title}</h1>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">{children}</CardContent>
        </Card>
      </div>
    </main>
  );
}
