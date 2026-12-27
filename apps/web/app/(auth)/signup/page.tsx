import Link from "next/link";
import { IconInnerShadowTop } from "@tabler/icons-react";

import { SignupForm } from "~/components/signup-form";
import { RetroGrid } from "~/components/ui/retro-grid";

export default function SignupPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <IconInnerShadowTop className="size-5 text-primary" />
            rayForms
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <SignupForm />
          </div>
        </div>
      </div>
      <div className="relative hidden flex-col items-center justify-center overflow-hidden border-l-2 bg-background lg:flex">
        <div className="z-10 px-8 text-center">
          <h2 className="text-4xl font-black tracking-tight text-foreground">
            Build Forms
            <br />
            <span className="text-primary">That Feel Alive</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xs text-sm text-muted-foreground">
            Create, share, and collect responses with rayForms.
          </p>
        </div>
        <RetroGrid />
      </div>
    </div>
  );
}
