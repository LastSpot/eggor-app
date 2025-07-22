import { Text } from "react-native";
import { Button } from "@/components/ui/button";
import { getPlaidLinkToken, checkLinkSession } from "@/services/plaid";
import { useState, useEffect } from "react";

import { LinkSuccess, create, open } from "react-native-plaid-link-sdk";

export default function AddBankButton({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const [isLoading, setLoading] = useState(false);
  const [linkReady, setLinkReady] = useState(false);

  const handleSuccess = async (success: LinkSuccess) => {
    try {
      setLoading(true);
      await checkLinkSession(success.metadata, success.publicToken);
      onSuccess();
    } catch (error) {
      console.error("Plaid link success handling failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExit = async () => {
    try {
      const token = await getPlaidLinkToken();
      create({ token: token });
      setLinkReady(true);
    } catch (error) {
      console.error("Plaid link exit handling failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    if (!linkReady) return;

    try {
      open({ onSuccess: handleSuccess, onExit: handleExit });
    } catch (error) {
      console.error("Error opening Plaid link", error);
    }
  };

  useEffect(() => {
    const getToken = async () => {
      setLoading(true);
      try {
        const token = await getPlaidLinkToken();
        create({ token: token });
        setLinkReady(true);
      } catch (error) {
        console.error("Token initialization error", error);
      } finally {
        setLoading(false);
      }
    };

    getToken();
  }, []);

  return (
    <Button
      onPress={handleClick}
      className="mt-10 bg-[#E63946] rounded-3xl mb-10"
      disabled={isLoading || !linkReady}
    >
      <Text className="text-white">
        {isLoading ? "Loading..." : "Add bank account"}
      </Text>
    </Button>
  );
}
