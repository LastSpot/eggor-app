"use client";

import { useState, useEffect, useCallback } from "react";
import { SquarePen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { PlaidLinkOnSuccess, usePlaidLink } from "react-plaid-link";
import { getPlaidLinkToken, getPlaidAccessToken } from "../../_actions/plaid";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function ModifyBankButton({
  institution_id,
}: {
  institution_id: string;
}) {
  const [loading, setLoading] = useState(false);
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchLinkToken = async () => {
      setLoading(true);
      try {
        const access_token = await getPlaidAccessToken(institution_id);
        const { link_token } = await getPlaidLinkToken(access_token);
        setLinkToken(link_token);
      } catch (err) {
        console.error("Error fetching Plaid Link token", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLinkToken();
  }, [institution_id]);

  const onSuccess = useCallback<PlaidLinkOnSuccess>(async () => {
    setLoading(true);
    try {
      router.refresh();
    } catch (error) {
      console.error("Error checking link session", error);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess: onSuccess,
  });

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="link"
          onClick={() => open()}
          disabled={loading || (linkToken ? !ready : false)}
          className="text-black cursor-pointer hover:no-underline"
        >
          <SquarePen className="size-4" color="black" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Modify your bank account</p>
      </TooltipContent>
    </Tooltip>
  );
}
