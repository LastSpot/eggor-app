import { Text, ScrollView, Alert, View } from "react-native";
import { Button } from "@/components/ui/button";
import { Text as UIText } from "@/components/ui/text";
import {
  getPlaidLinkToken,
  exchangePublicToken,
  getPlaidAccounts,
} from "@/services/plaid";
import type { PlaidAccount } from "@/types/Plaid";
import useAuth from "@/hooks/useAuth";
import { useState, useCallback, useEffect } from "react";
import PlaidAccountCard from "@/components/wallet/PlaidAccountCard";

import {
  LinkExit,
  LinkLogLevel,
  LinkSuccess,
  LinkOpenProps,
  LinkTokenConfiguration,
  create,
  open,
} from "react-native-plaid-link-sdk";

export default function Wallet() {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [accounts, setAccounts] = useState<PlaidAccount[]>([]);

  const fetchAccounts = useCallback(async () => {
    try {
      const accounts = await getPlaidAccounts();
      setAccounts(accounts.accounts);
    } catch (error) {
      console.error("Error fetching accounts:", error);
    }
  }, []);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  // Handle successful bank connection
  const handlePlaidSuccess = useCallback(
    async (success: LinkSuccess) => {
      try {
        // Exchange the public token for an access token
        await exchangePublicToken(success.publicToken);
        Alert.alert(
          "Success!",
          "Your bank account has been connected successfully."
        );
        // Refresh accounts after successful connection
        await fetchAccounts();
      } catch (error) {
        console.error("Error exchanging token:", error);
        Alert.alert("Error", "Failed to complete bank connection");
      }
    },
    [fetchAccounts]
  );

  // Handle Link exit/cancellation
  const handlePlaidExit = useCallback((exitInfo: LinkExit) => {
    if (exitInfo.error) {
      console.error("Plaid Link Error:", exitInfo.error);
      Alert.alert("Connection Error", "Failed to connect your bank account");
    } else {
      console.log("User exited Link flow");
    }
  }, []);

  // Main handler for "Add card" button
  const handleAddWallet = useCallback(async () => {
    setIsLoading(true);
    try {
      // Step 1: Fetch link token
      const response = await getPlaidLinkToken(user?.id || "");
      const linkToken = response.link_token;

      const tokenConfig: LinkTokenConfiguration = {
        token: linkToken,
        logLevel: LinkLogLevel.ERROR,
      };
      await create(tokenConfig);

      // Step 3: Open Link flow
      const openProps: LinkOpenProps = {
        onSuccess: handlePlaidSuccess,
        onExit: handlePlaidExit,
      };
      open(openProps);
    } catch (error) {
      console.error("Error in Link flow:", error);
      Alert.alert("Error", "Failed to initialize bank connection");
    } finally {
      setIsLoading(false);
    }
  }, [user, handlePlaidSuccess, handlePlaidExit]);

  return (
    <ScrollView className="flex flex-col flex-1 bg-white p-2">
      <Text className="text-2xl font-bold text-center text-[#E63946]">
        Wallet
      </Text>
      <View className="flex flex-col mt-10 gap-4">
        {accounts.length > 0 ? (
          accounts.map((account) => (
            <PlaidAccountCard key={account.account_id} account={account} />
          ))
        ) : (
          <Text>No accounts found</Text>
        )}
      </View>
      <Button
        className="mt-10 bg-[#E63946]"
        onPress={handleAddWallet}
        disabled={isLoading || !user}
      >
        <UIText className="text-white">
          {isLoading ? "Loading..." : "Add bank account"}
        </UIText>
      </Button>
    </ScrollView>
  );
}
