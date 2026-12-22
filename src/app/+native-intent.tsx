// Google sends the user back to the app with a link like `duolingoclone://sso-callback`.
// Clerk reads that link itself (through the in-app browser), and there is no screen for it.
// Returning null here tells Expo Router to ignore the link, so it does not try to navigate to a missing route.
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  if (path.includes("sso-callback")) {
    // If the app was started by this link, open the normal start screen instead
    return initial ? "/" : null;
  }
  return path;
}
