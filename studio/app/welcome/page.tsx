import type { Metadata } from "next";
import { StudioMark } from "@/components/studio/studio-mark";
import { WelcomeFlow } from "@/components/studio/welcome-flow";

// Fake auth screen: kept out of search results.
export const metadata: Metadata = { title: "Welcome", robots: { index: false, follow: false } };

// First run, shown once after sign-up (proxy.ts sends /app here while the flag cookie is set).
// The flow's own "Skip for now" clears the flag and opens the dashboard.
export default function WelcomePage() {
  return (
    <main className="flex min-h-svh flex-col gap-6 p-4 md:p-10">
      <header className="flex items-center">
        <StudioMark />
      </header>
      <div className="flex flex-1 flex-col justify-center">
        <WelcomeFlow />
      </div>
      <p className="text-center text-xs text-muted-foreground">
        Demo desk: your answers stay in this tab.
      </p>
    </main>
  );
}
