"use client";

import { signIn } from "next-auth/react";

export function SocialButtons() {
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        className="border px-3 py-2"
        onClick={() => signIn("github", { callbackUrl: "/" })}
      >
        GitHub
      </button>
      <button
        type="button"
        className="border px-3 py-2"
        onClick={() => signIn("google", { callbackUrl: "/" })}
      >
        Google
      </button>
    </div>
  );
}
