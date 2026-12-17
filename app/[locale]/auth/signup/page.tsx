"use client";

import { SocialButtons } from "@/shared/auth/social-buttons";

export default function SignUpPage() {
  return (
    <div className="mx-auto flex w-full max-w-xs flex-col gap-3 p-8">
      <h1 className="text-2xl">Sign up</h1>
      <SocialButtons />
    </div>
  );
}
