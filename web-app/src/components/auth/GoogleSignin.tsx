"use client";

import { Button } from "../ui/button";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { getURL } from "@/lib/utils";
import { toast } from "sonner";

export default function GoogleSignin() {
  const supabase = createClient();

  const handleGoogleSignin = async () => {
    try {
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${getURL()}/api/auth/callback?next=/`,
          scopes: "", // Optional scopes
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Google authentication failed"
      );
    }
  };

  return (
    <Button
      variant="outline"
      type="button"
      className="w-full hover:bg-black hover:text-white cursor-pointer border-black/30 border-2"
      onClick={handleGoogleSignin}
    >
      <Image
        src="/icons/google-icon.svg"
        alt="Google Icon"
        width={24}
        height={24}
      />
      Continue with Google
    </Button>
  );
}
