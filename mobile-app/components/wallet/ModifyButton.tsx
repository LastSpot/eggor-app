import { Button } from "@/components/ui/button";
import { getPlaidLinkToken, getPlaidAccessToken } from "@/services/plaid";
import { useState } from "react";

import { create, open } from "react-native-plaid-link-sdk";
import { SquarePen } from "lucide-react-native";

export default function ModifyButton({
  institution_id,
  onSuccess,
}: {
  institution_id: string;
  onSuccess: () => void;
}) {
  const [isLoading, setLoading] = useState(false);

  const handleSuccess = () => {
    onSuccess();
    setLoading(false);
  };

  const onExit = () => {
    setLoading(false);
  };

  const handleClick = async () => {
    setLoading(true);
    try {
      const access_token = await getPlaidAccessToken(institution_id);
      const link_token = await getPlaidLinkToken(access_token);
      create({ token: link_token });
      open({ onSuccess: handleSuccess, onExit });
    } catch (error) {
      console.error("Error opening Plaid link", error);
      setLoading(false);
    }
  };

  return (
    <Button
      variant="link"
      size="icon"
      onPress={handleClick}
      disabled={isLoading}
    >
      <SquarePen size={20} />
    </Button>
  );
}
