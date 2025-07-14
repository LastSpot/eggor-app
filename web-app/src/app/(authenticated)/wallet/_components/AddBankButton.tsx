"use client";

import { useState, useCallback, useEffect } from "react";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { usePlaidLink } from "react-plaid-link";
import { getPlaidLinkToken, exchangePublicToken } from "../../_actions/plaid";
import { createClient } from "@/lib/supabase/client";

export default function AddBankButton() {
  const [loading, setLoading] = useState(false);
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();
  // Fetch a new Link token from the server
  const fetchLinkToken = useCallback(async () => {
    setLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user?.id) throw new Error("No authenticated user");

      const { link_token } = await getPlaidLinkToken(user.id as string);
      setLinkToken(link_token);
    } catch (err) {
      console.error("Unable to create Plaid Link token", err);
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  const onSuccess = useCallback(
    async (public_token: string) => {
      try {
        await exchangePublicToken(public_token);
        router.refresh();
      } catch (err) {
        console.error("Error exchanging Plaid public token", err);
      }
    },
    [router]
  );

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  // Automatically open Plaid Link when the token is ready
  useEffect(() => {
    if (linkToken && ready) {
      open();
    }
  }, [linkToken, ready, open]);

  const handleClick = useCallback(async () => {
    if (!linkToken) {
      await fetchLinkToken();
    } else if (ready) {
      open();
    }
  }, [fetchLinkToken, linkToken, open, ready]);

  return (
    <Button
      onClick={handleClick}
      disabled={loading || (linkToken ? !ready : false)}
      className="w-fit"
    >
      {loading ? "Connecting..." : "Add bank"}
    </Button>
  );
}
