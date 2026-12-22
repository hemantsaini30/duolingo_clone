// Extends app.json. Expo loads .env before evaluating this file, so the PostHog values
// are embedded at build time and read in the app through expo-constants.
module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    posthogProjectToken: process.env.POSTHOG_PROJECT_TOKEN,
    posthogHost: process.env.POSTHOG_HOST || "https://us.i.posthog.com",
  },
});
