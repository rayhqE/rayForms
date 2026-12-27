import Link from "next/link";
import { IconInnerShadowTop } from "@tabler/icons-react";

import { LoginForm } from "~/components/login-form";
import { MagicCard } from "~/components/ui/magic-card";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center gap-6 p-6 md:p-10">
      <Link href="/" className="flex items-center gap-2 font-bold text-lg">
        <IconInnerShadowTop className="size-5 text-primary" />
        rayForms
      </Link>
      <div className="w-full max-w-sm">
        <MagicCard>
          <LoginForm />
        </MagicCard>
      </div>
    </div>
  );
}
