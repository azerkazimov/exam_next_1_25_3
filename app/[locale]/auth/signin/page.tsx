"use client";

import { SocialButtons } from "@/shared/auth/social-buttons";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

export default function SignInPage() {
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      username: form.get("username"),
      password: form.get("password"),
      redirect: false,
    });

    if (result?.error) {
      setError("Wrong login or password");
      return;
    }

    window.location.href = "/";
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto flex w-full max-w-xs flex-col gap-3 p-8">
      <h1 className="text-2xl">Sign in</h1>
      <input name="username" placeholder="Login" className="border px-3 py-2" />
      <input
        name="password"
        type="password"
        placeholder="Password"
        className="border px-3 py-2"
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button type="submit" className="border px-3 py-2">
        Sign in
      </button>
      <SocialButtons />
    </form>
  );
}
