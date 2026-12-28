import { ApiError } from "@/api/client";
import type { Role } from "@/api/session";

const ROLES: readonly Role[] = ["reader", "member", "admin"];

/** Each role may do everything that the ones before it may. */
export const isRoleAllowed = (role: Role, minimum: Role): boolean => ROLES.indexOf(role) >= ROLES.indexOf(minimum);

/** Returns the address of the sign-in page that comes back to `address` afterwards. */
export const getSignInAddress = (address: string): string =>
  address === "/" ? "/sign-in" : `/sign-in?returnTo=${encodeURIComponent(address)}`;

/** Returns the page to open after the sign-in. An address outside the board becomes the first page. */
export function getReturnAddress(value: string | null, origin: string): string {
  if (!value || !URL.canParse(value, origin)) {
    return "/";
  }

  const url = new URL(value, origin);
  const isPage = url.origin === origin && !url.pathname.startsWith("//") && url.pathname !== "/sign-in";

  return isPage ? url.pathname + url.search + url.hash : "/";
}

const MESSAGES: Record<string, string> = {
  invalid_credentials: "The username or the password is wrong.",
  invalid_link: "This link does not work. Ask an administrator for a new one.",
  link_already_used: "This link was already used. Ask an administrator for a new one.",
  link_expired: "This link expired. Ask an administrator for a new one.",
  network_error: "The board did not answer. Check your connection and try again.",
  validation_error: "The board refused these values. Check them and try again.",
  weak_password: "This password is too similar to the username. Choose another one.",
};

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError && error.code === "rate_limited") {
    const minutes = Math.ceil((error.retryAfterSeconds ?? 60) / 60);

    return `Too many attempts. Try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`;
  }

  return (error instanceof ApiError && MESSAGES[error.code]) || "Something went wrong. Try again.";
}
