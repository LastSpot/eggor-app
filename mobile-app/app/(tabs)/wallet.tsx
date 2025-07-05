import { View, Text, ScrollView } from "react-native";
import { Button } from "@/components/ui/button";
import { Text as UIText } from "@/components/ui/text";
import { getPlaidLinkToken } from "@/services/plaid";
import useAuth from "@/hooks/useAuth";

export default function Wallet() {
  const { user } = useAuth();
  const handleAddWallet = async () => {
    if (!user) {
      console.error("User not found");
      return;
    }
    await getPlaidLinkToken(user.id);
  };

  return (
    <ScrollView className="flex flex-col flex-1 bg-white p-2 gap-10">
      <Text className="text-2xl font-bold text-center">Wallet</Text>
      <Button onPress={handleAddWallet}>
        <UIText>Connect Bank Account</UIText>
      </Button>
    </ScrollView>
  );
}
