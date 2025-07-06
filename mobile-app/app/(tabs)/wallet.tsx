import { Text, ScrollView, Alert } from "react-native";
import { Button } from "@/components/ui/button";
import { Text as UIText } from "@/components/ui/text";
import { getPlaidLinkToken, exchangePublicToken } from "@/services/plaid";
import useAuth from "@/hooks/useAuth";
import { useState, useCallback } from "react";

import {
  LinkExit,
  LinkEvent,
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

  // Handle successful bank connection
  const handlePlaidSuccess = useCallback(async (success: LinkSuccess) => {
    try {
      console.log("Plaid Link Success:", success);
      console.log("Public token:", success.publicToken);

      // Exchange the public token for an access token
      const result = await exchangePublicToken(success.publicToken);
      console.log("Token exchange result:", result);

      Alert.alert(
        "Success!",
        "Your bank account has been connected successfully."
      );
    } catch (error) {
      console.error("Error exchanging token:", error);
      Alert.alert("Error", "Failed to complete bank connection");
    }
  }, []);

  // Handle Link exit/cancellation
  const handlePlaidExit = useCallback((exitInfo: LinkExit) => {
    console.log("Plaid Link Exit:", exitInfo);

    if (exitInfo.error) {
      console.error("Plaid Link Error:", exitInfo.error);
      Alert.alert("Connection Error", "Failed to connect your bank account");
    } else {
      console.log("User exited Link flow");
    }
  }, []);

  // Handle real-time Link events
  const handlePlaidEvent = useCallback((event: LinkEvent) => {
    console.log("Plaid Link Event:", event);
    // Log events for debugging/analytics
  }, []);

  // Main handler for "Add card" button
  const handleAddWallet = useCallback(async () => {
    if (!user) {
      Alert.alert("Error", "Please sign in to connect your bank account");
      return;
    }

    setIsLoading(true);

    try {
      // Step 1: Fetch link token
      console.log("Fetching link token...");
      const response = await getPlaidLinkToken(user.id);
      const linkToken = response.link_token;

      // Step 2: Create Link session (preload)
      console.log("Creating Link session...");
      const tokenConfig: LinkTokenConfiguration = {
        token: linkToken,
        logLevel: LinkLogLevel.ERROR,
      };
      await create(tokenConfig);

      // Step 3: Open Link flow
      console.log("Opening Link flow...");
      const openProps: LinkOpenProps = {
        onSuccess: handlePlaidSuccess,
        onExit: handlePlaidExit,
      };
      await open(openProps);
    } catch (error) {
      console.error("Error in Link flow:", error);
      Alert.alert("Error", "Failed to initialize bank connection");
    } finally {
      setIsLoading(false);
    }
  }, [user, handlePlaidSuccess, handlePlaidExit]);

  return (
    <ScrollView className="flex flex-col flex-1 bg-white p-2 gap-10">
      <Text className="text-2xl font-bold text-center">Wallet</Text>

      <Button onPress={handleAddWallet} disabled={isLoading || !user}>
        <UIText>{isLoading ? "Loading..." : "Add card"}</UIText>
      </Button>
    </ScrollView>
  );
}
