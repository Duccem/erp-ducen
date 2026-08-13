/** Where a completed sign-in lands. The dashboard guards membership itself. */
export const AFTER_AUTH_REDIRECT = "/dashboard";

/**
 * Where a sign-up lands when it did not come from an invitation. A brand new
 * user has no organization yet, so they set one up before seeing the app.
 */
export const SETUP_ORGANIZATION_PATH = "/setup-organization";

/** Where better-auth sends the user once it has validated the reset token. */
export const RESET_PASSWORD_PATH = "/reset-password";

/** Mirrors `emailAndPassword.resetPasswordTokenExpiresIn` in the auth server config. */
export const PASSWORD_RESET_EXPIRY_MINUTES = 10;

/** Mirrors better-auth's default `emailAndPassword.minPasswordLength`. */
export const MIN_PASSWORD_LENGTH = 8;

/** Query param carrying "send me back here once I am authenticated". */
export const REDIRECT_PARAM = "redirect";

/**
 * Narrows an untrusted `?redirect=` value to a path on this origin, or `null`
 * when there is nothing usable. Absolute URLs, protocol-relative ones
 * (`//evil.com`, `/\evil.com`) and anything that is not a path are rejected,
 * so a crafted link cannot bounce a freshly authenticated user off-site.
 *
 * Callers pick their own fallback, because where you land with no explicit
 * destination differs between logging in and signing up.
 */
export function resolveRedirectPath(
  value: string | string[] | undefined,
): string | null {
  const candidate = Array.isArray(value) ? value[0] : value;

  if (!candidate?.startsWith("/")) {
    return null;
  }

  if (candidate.startsWith("//") || candidate.startsWith("/\\")) {
    return null;
  }

  return candidate;
}

/** Builds a link to `path` that preserves where the user was headed, if anywhere. */
export function withRedirect(path: string, redirectTo: string | null): string {
  if (!redirectTo) {
    return path;
  }

  return `${path}?${REDIRECT_PARAM}=${encodeURIComponent(redirectTo)}`;
}
