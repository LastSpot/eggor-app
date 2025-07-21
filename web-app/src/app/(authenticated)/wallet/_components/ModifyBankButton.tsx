"use client";

import { useState, useEffect } from "react";
import { SquarePen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { usePlaidLink } from "react-plaid-link";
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

  const onSuccess = () => {
    router.refresh();
  };

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess: onSuccess,
  });

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="link"
          size="icon"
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
