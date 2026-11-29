"use client";

import { OnboardingFlow } from "@/components/onboarding-flow";
import { completeOnboarding, skipOnboarding } from "@/app/actions";

// onboarding-01 with the first-run flag cleared on Finish. The cookie goes before the summary
// step shows, so a reload after Finish lands on the dashboard; the summary's link goes there too.
// "Skip for now" runs the server action (not a skipHref link), so the flag is gone before /app.
export function WelcomeFlow() {
  return (
    <OnboardingFlow
      libraryHref="/app"
      onComplete={() => void completeOnboarding()}
      onSkip={() => void skipOnboarding()}
    />
  );
}
