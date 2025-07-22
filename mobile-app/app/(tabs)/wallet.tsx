import { Text, ScrollView, View, RefreshControl } from "react-native";
import { getPlaidAccounts } from "@/services/plaid";
import { useState, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import BankCollapse from "@/components/wallet/BankCollapse";

import { PlaidItem } from "@/types/Plaid";
import AddBankButton from "@/components/wallet/AddBankButton";

export default function Wallet() {
  const [isLoading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState<PlaidItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAccounts = useCallback(async () => {
    try {
      const accountsData = await getPlaidAccounts();
      setAccounts(accountsData);
    } catch (error) {
      console.error("Failed to fetch accounts:", error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      const loadInitialData = async () => {
        setLoading(true);
        await fetchAccounts();
        setLoading(false);
      };
      loadInitialData();
    }, [fetchAccounts])
  );

  const onSuccess = useCallback(async () => {
    await fetchAccounts();
  }, [fetchAccounts]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchAccounts();
    setRefreshing(false);
  }, [fetchAccounts]);

  return (
    <ScrollView
      className="flex flex-col flex-1 bg-white p-2"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Text className="text-2xl font-bold text-center text-[#E63946]">
        Wallet
      </Text>
      <View className="flex flex-col mt-10 gap-4 px-2">
        {isLoading && !refreshing ? (
          <Text className="font-semibold">Getting your accounts...</Text>
        ) : accounts.length > 0 ? (
          accounts.map((account) => (
            <BankCollapse
              key={account.item_id}
              item={account}
              onSuccess={onSuccess}
            />
          ))
        ) : (
          <Text className="font-semibold">
            Add a bank account to get started
          </Text>
        )}
      </View>
      <AddBankButton onSuccess={onSuccess} />
    </ScrollView>
  );
}
