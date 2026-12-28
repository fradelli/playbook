import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { Badge } from "@fradelli/ui/badge";
import { Spinner } from "@fradelli/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@fradelli/ui/table";
import { useEffect, useState } from "react";
import { type Account, listAccounts } from "@/api/accounts";
import { getAccountState } from "./account-list.utils";

/** Shows who has an account. */
export function AccountList() {
  const [accounts, setAccounts] = useState<Account[] | "loading" | "failed">("loading");

  useEffect(() => {
    let isOpen = true;

    listAccounts().then(
      (list) => isOpen && setAccounts(list),
      () => isOpen && setAccounts("failed"),
    );

    return () => {
      isOpen = false;
    };
  }, []);

  if (accounts === "loading") {
    return <Spinner aria-label="Loading the accounts" />;
  }

  if (accounts === "failed") {
    return (
      <Alert role="alert" variant="destructive">
        <AlertDescription>The accounts could not be loaded. Reload the page to try again.</AlertDescription>
      </Alert>
    );
  }

  return (
    <Table aria-label="Accounts">
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Username</TableHead>
          <TableHead scope="col">Role</TableHead>
          <TableHead scope="col">State</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {accounts.map((account) => (
          <TableRow key={account.id}>
            <TableCell>{account.displayName}</TableCell>
            <TableCell>{account.username}</TableCell>
            <TableCell>{account.role}</TableCell>
            <TableCell>
              <Badge variant="secondary">{getAccountState(account)}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
