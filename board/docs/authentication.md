# Accounts and sign-in

How a user gets an account and signs in, and how the API checks the role. For anyone who adds an operation, runs the board, or reads the session in the page. The rules come from the sections "Accounts" and "Access" of the [decision document](../../docs/decisions/playbook-board.md).

## Operations

| Operation | Needs | Answer |
| --- | --- | --- |
| `POST /api/auth/sign-in` | Username and password | `204` with the session cookie |
| `POST /api/auth/set-password` | The token of a link and a password | `204`. The user signs in after it |
| `GET /api/auth/session` | A session | `200` with the account ID, username, name, and role |
| `POST /api/auth/sign-out` | A session | `204`, and the session ends |
| `GET /api/accounts` | `admin` | `200` with every account |
| `POST /api/accounts` | `admin` | `201` with the account and its link |
| `POST /api/accounts/{id}/password-link` | `admin` | `201` with a new link |
| `PUT /api/accounts/{id}/role` | `admin` | `200` with the account |
| `POST /api/accounts/{id}/disable` and `/enable` | `admin` | `200` with the account |

## Create the first administrator

An operator runs this command next to the API, with its configuration, after `migrate`. It asks for the username and the name, and prints the link.

```shell
dotnet run --project src/Board.Api -- create-admin
```

When the username already belongs to an administrator, the command prints a new link for it. That is the way back when the only administrator loses the password. It creates nobody while another administrator can sign in. Its exit code is 1 when it prints no link.

## Links

1. `POST /api/accounts` and `POST /api/accounts/{id}/password-link` answer with `<App__Origin>/set-password#token=<token>`. The API shows the link only once, and the administrator sends it to the user.
2. The browser never sends the part after `#` to a server. The page sends the token and the new password to `POST /api/auth/set-password`.

A link works once, for 24 hours, and a new one replaces the unused one. Creating a link changes nothing for the user until its use. Using it ends every session of the account.

| Answer | Meaning |
| --- | --- |
| `400` with `validation_error` | The password has fewer than 12 or more than 128 characters. The link stays unused |
| `400` with `weak_password` | The password is little more than the username. The link stays unused |
| `401` with `invalid_link` | Unknown or replaced link, or a disabled account |
| `409` with `link_already_used` | Used |
| `410` with `link_expired` | Older than 24 hours |

## Accounts

- A username has 3 to 32 letters without accents, digits, dots, hyphens, or underscores. Letter case does not matter.
- Nothing deletes an account. Disabling it ends its sessions and stops its link. Enabling it brings back the password, not the sessions.
- A new role counts at the next request.
- The board keeps one administrator who can sign in. Changing the role of the last one, or disabling it, answers `422` with `last_administrator`. An administrator without a password does not count.

## Passwords

| Item | Value |
| --- | --- |
| Algorithm | Argon2id, 19 MiB of memory, 2 passes, 1 lane: the minimum of the [OWASP cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) |
| Salt and hash | 16 random bytes and 32 bytes |
| Stored form | `$argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash>` |
| Library | [`NSec.Cryptography`](https://nsec.rocks) 26.4.0, MIT, over `libsodium` 1.0.22, ISC |

NSec was chosen because it uses `libsodium`, has releases in 2026, and is tested by its author with .NET 10 on Alpine and Windows. The other .NET packages found, Konscious and Isopoh, have had no release since 2024 and 2023.

Each stored hash names its parameters, so a password keeps working after they change. The new parameters count for passwords set after the change. The checks that run at the same time are limited to the number of processors, because each one takes 19 MiB.

An unknown username, a wrong password, an account without a password, and a disabled account all receive `401` with `invalid_credentials`. The API does the same password work for all of them.

## Session

| Item | Value |
| --- | --- |
| Token | 32 random bytes. The database keeps only the SHA-256 hash |
| Cookie | `__Host-board_session`, `HttpOnly`, `Secure`, `SameSite=Lax`, path `/`. In development, `board_session` without `Secure` |
| Idle limit | 30 days. A request moves it, at most once in 24 hours |
| Total limit | 90 days after the sign-in |

The page cannot read the cookie. `board.signed-in` in the local storage only marks that the browser had a session, so the sign-in page can say that it ended.

The API reads the session and the account on every request that needs them. `401` with `invalid_session` never tells the cause.

## Roles in a new operation

Every operation needs a session. Without anything else, a read needs `reader` and a write needs `member`.

- To ask for another role, add `[RequireRole(AccountRole.Admin)]`.
- To open an operation to everyone, add `[AllowAnonymous]` and its path to the list in `AuthorizationTests`, which fails when the list and the API differ.
- To know who is asking, read `HttpContext.GetCurrentSession()`.

A role that is not enough receives `403` with `forbidden`. Ending the own session is the only write that a `reader` may do.

## Limits

Over a limit, the API answers `429` with `rate_limited` and a `Retry-After` header in seconds.

| Setting, after `Access__Limits__` | Counts | Default |
| --- | --- | --- |
| `SignInPerAddress` | Failed sign-ins from one address | 20 in 15 minutes |
| `SignInPerUsername` | Failed sign-ins to one username, with or without an account | 10 in 15 minutes |
| `UseLinkPerAddress` | Uses of a link from one address | 10 in 15 minutes |

Change one with `__Permits` and `__Window`, such as `Access__Limits__SignInPerUsername__Window=00:15:00`. The window starts at the first use.

- Someone who fails on purpose can stop the sign-in of one username until the window ends. Open sessions keep working.
- The counters live in PostgreSQL and hold an address or a username only as a hash with the key `Access__RateLimitSecret`.
- The addresses of one IPv6 `/64` network count together. Behind a proxy, set `Proxy__TrustedNetworks`, or everyone counts as one address.

## Data and logs

Every hour, the API deletes the counters of past windows, the sessions older than 90 days, and the links that expired more than a day ago.

Logs never have a password, a token, or a link. A request path can have an account ID.
