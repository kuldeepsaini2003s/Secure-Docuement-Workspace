# Decisions

Short notes on the main choices.

## Stack

Separate React client and Express/TypeScript server so the client/server line is
clear — the server decides everything, the client just renders. Files sit on
local disk behind one storage module, so swapping in S3 later only touches that
file.

## Auth

Simple login only (no register/reset, per the brief). Session is a signed
httpOnly cookie that holds the user id. The role is read from the database on
every request, which is why role changes apply right away.

## Authorization

The rules live in one place: `document.policy.ts` has the pure can/can-grant
functions, and `authorizeDocument` is the only way a route loads a document —
it loads and checks in one step, so a route can't skip the check. Documents you
can't see return 404, not 403, so their existence isn't leaked.

## Data

Shares are their own collection keyed by (document, user). Versions are an array
on the document with a pointer to the current one. Role lives on the user.

## View only links

A link streams the file inline and nothing else. It's checked on every request,
so it stops the moment it expires or is revoked. It does not try to stop
screenshots or saving the file once someone can already see it — that's out of
scope.

## Left out on purpose

- **Groups (5.4)** — removed on request. Sharing is user-to-user only.
- **Refresh tokens** — kept to a single session cookie to match "simple login".
- **In-app viewer on the document list** — the brief only asks for download
  there, so viewing inline is only on the public share page.
- No rate limiting or virus scanning on uploads.

## What I'd do next

S3 storage behind the existing module, the CSV inspection service, and login
rate limiting.
