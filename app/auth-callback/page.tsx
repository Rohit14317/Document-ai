"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { trpc } from "../_trpc/client";
import { Loader2 } from "lucide-react";

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const origin = searchParams.get("origin") ?? "/dashboard";

  const { mutate } = trpc.authCallback.useMutation({
    retry: 1,
    retryDelay: 1000,

    onSuccess: () => {
      router.push(origin);
    },

    onError: () => {
      // ✅ Redirect to Kinde login (correct)
      window.location.href = `/api/auth/login?post_login_redirect_url=${encodeURIComponent(
        origin
      )}`;
    },
  });

  useEffect(() => {
    mutate();
  }, [mutate]);

  return (
    <div className="w-full mt-24 flex items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="animate-spin h-10 w-10 text-gray-600" />
        <h3 className="text-sm text-muted-foreground">
          Setting up your account
        </h3>
      </div>
    </div>
  );
}
