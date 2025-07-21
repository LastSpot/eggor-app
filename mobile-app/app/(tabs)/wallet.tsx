import { Text, ScrollView, View } from "react-native";
import { Button } from "@/components/ui/button";
import { Text as UIText } from "@/components/ui/text";
import {
  getPlaidLinkToken,
  getPlaidAccounts,
  checkLinkSession,
} from "@/services/plaid";
import { useState, useEffect } from "react";
import BankCollapse from "@/components/wallet/BankCollapse";

import { LinkSuccess, create, open } from "react-native-plaid-link-sdk";
import { useRouter } from "expo-router";
import { PlaidItem } from "@/types/Plaid";

export default function Wallet() {
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();
  const [linkReady, setLinkReady] = useState(false);
  const [accounts, setAccounts] = useState<PlaidItem[]>([]);

  const onSuccess = async (success: LinkSuccess) => {
    try {
      setLoading(true);
      await checkLinkSession(success.metadata, success.publicToken);
      // Refresh data / navigate if needed
      router.reload();
    } catch (error) {
      console.error("Plaid link success handling failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddWallet = () => {
    if (!linkReady) return;

    try {
      open({ onSuccess });
    } catch (error) {
      console.error("Error opening Plaid link", error);
    }
  };

  // Fetch link token and accounts when screen mounts
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        // run both requests in parallel, wait for both to finish
        const [token, fetchedAccounts] = await Promise.all([
          getPlaidLinkToken(),
          getPlaidAccounts(),
        ]);

        create({ token: token });
        setLinkReady(true);
        setAccounts(fetchedAccounts);
      } catch (error) {
        console.error("Initialization error", error);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  return (
    <ScrollView className="flex flex-col flex-1 bg-white p-2">
      <Text className="text-2xl font-bold text-center text-[#E63946]">
        Wallet
      </Text>
      <View className="flex flex-col mt-10 gap-4 px-2">
        {isLoading ? (
          <Text className="font-semibold">Getting your accounts...</Text>
        ) : accounts.length > 0 ? (
          accounts.map((account) => (
            <BankCollapse key={account.item_id} item={account} />
          ))
        ) : (
          <Text className="font-semibold">
            Add a bank account to get started
          </Text>
        )}
      </View>
      <Button
        className="mt-10 bg-[#E63946] rounded-3xl"
        onPress={handleAddWallet}
        disabled={isLoading || !linkReady}
      >
        <UIText className="text-white">
          {isLoading ? "Loading..." : "Add bank account"}
        </UIText>
      </Button>
    </ScrollView>
  );
}
