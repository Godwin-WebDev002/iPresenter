import React, { Suspense } from "react";
import { LoginClient } from "@/components/LoginClient";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-md px-4 py-24 text-center text-sm text-white/60">
          Loading sign in...
        </div>
      }
    >
      <LoginClient />
    </Suspense>
  );
}
