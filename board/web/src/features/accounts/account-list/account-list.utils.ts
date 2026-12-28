import type { Account } from "@/api/accounts";

export function getAccountState({ disabledAt, hasPassword }: Account): string {
  if (disabledAt) {
    return "Disabled";
  }

  return hasPassword ? "Active" : "Waiting for the first password";
}
