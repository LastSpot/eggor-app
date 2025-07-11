import React from "react";
import { View, Text } from "react-native";
import type { PlaidAccount } from "@/types/Plaid";

interface PlaidAccountCardProps {
  account: PlaidAccount;
}

export default function PlaidAccountCard({ account }: PlaidAccountCardProps) {
  return (
    <View className="flex flex-col gap-2 p-4 bg-white rounded-lg shadow-lg">
      <Text className="text-lg font-semibold">{account.name}</Text>
      <Text className="text-sm text-gray-500">
        **** **** **** **** {account.mask}
      </Text>
    </View>
  );
}
