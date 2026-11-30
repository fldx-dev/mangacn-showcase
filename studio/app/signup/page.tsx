import type { Metadata } from "next";
import { SignupForm } from "@/components/signup-form";
import { FocusLines } from "@/components/focus-lines";
import { HalftoneBackground } from "@/components/halftone-background";
import { MangaFrame } from "@/components/manga-frame";
import { SfxText } from "@/components/sfx-text";
import { StudioMark } from "@/components/studio/studio-mark";
import { signUp } from "@/app/actions";

// Fake auth screen: kept out of search results.
export const metadata: Metadata = { title: "Sign up", robots: { index: false, follow: false } };

// signup-02's split screen as Studio's own route (the block's page installs as an example, which
// Studio deletes): the form gets the fake sign-up action and Studio's copy.
export default function SignupPage() {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <StudioMark />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <SignupForm
              action={signUp}
              title="Open your desk"
              description="Demo desk: nothing you type is stored."
              providers={null}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="relative hidden items-center justify-center p-10 lg:flex">
        <MangaFrame aspect="3/4" className="w-full max-w-md">
          <HalftoneBackground tone="light" fade="radial" />
          <FocusLines length="long" />
          <SfxText size="lg" rotate={6}>
            Shaa!
          </SfxText>
        </MangaFrame>
      </div>
    </main>
  );
}
