"use client";

import { useState, useEffect, useCallback } from "react";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  PlaidLinkOnSuccess,
  PlaidLinkOnSuccessMetadata,
  usePlaidLink,
} from "react-plaid-link";
import { getPlaidLinkToken, checkLinkSession } from "../../_actions/plaid";

export default function AddBankButton() {
  const [loading, setLoading] = useState(false);
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchLinkToken = async () => {
      setLoading(true);
      try {
        const { link_token } = await getPlaidLinkToken();
        setLinkToken(link_token);
      } catch (err) {
        console.error("Error fetching Plaid Link token", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLinkToken();
  }, []);

  const onSuccess = useCallback<PlaidLinkOnSuccess>(
    async (public_token: string, metadata: PlaidLinkOnSuccessMetadata) => {
      setLoading(true);
      try {
        await checkLinkSession(metadata, public_token);
        router.refresh();
      } catch (error) {
        console.error("Error checking link session", error);
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess: onSuccess,
  });

  return (
    <Button
      onClick={() => open()}
      disabled={loading || (linkToken ? !ready : false)}
      className="w-fit cursor-pointer"
    >
      {loading ? "Connecting..." : "Add bank account"}
    </Button>
  );
}
