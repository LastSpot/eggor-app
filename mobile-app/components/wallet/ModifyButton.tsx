import { Text, ScrollView, View } from "react-native";
import { Button } from "@/components/ui/button";
import { Text as UIText } from "@/components/ui/text";
import {
  getPlaidLinkToken,
  getPlaidAccounts,
  checkLinkSession,
  getPlaidAccessToken,
} from "@/services/plaid";
import { useState, useEffect } from "react";

import {
  // LinkExit,
  // LinkLogLevel,
  LinkSuccess,
  // LinkOpenProps,
  // LinkTokenConfiguration,
  create,
  open,
} from "react-native-plaid-link-sdk";
import { useRouter } from "expo-router";
import { SquarePen } from "lucide-react-native";

export default function ModifyButton({
  institution_id,
}: {
  institution_id: string;
}) {
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();

  const onSuccess = () => {
    router.reload();
  };

  const handleClick = async () => {
    setLoading(true);
    try {
      const access_token = await getPlaidAccessToken(institution_id);
      const link_token = await getPlaidLinkToken(access_token);
      create({ token: link_token });
      open({ onSuccess });
    } catch (error) {
      console.error("Error opening Plaid link", error);
    } finally {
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
