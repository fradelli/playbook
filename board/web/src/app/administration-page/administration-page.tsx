import { AccountList } from "@/features/accounts/account-list/account-list";

export function AdministrationPage() {
  return (
    <>
      <title>Administration · Fradelli board</title>
      <h1 className="mb-6 font-heading text-2xl font-semibold">Administration</h1>
      <AccountList />
    </>
  );
}
