"use client";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Logout() {
  const supabase = createClient();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <Button
      variant="destructive"
      className="w-full cursor-pointer"
      onClick={handleLogout}
    >
      Logout
    </Button>
  );
}
