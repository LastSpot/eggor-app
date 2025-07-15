import React from "react";
import { View, Text } from "react-native";
import type { PlaidAccount } from "@/types/Plaid";

interface PlaidAccountCardProps {
  account: PlaidAccount;
}

export default function PlaidAccountCard({ account }: PlaidAccountCardProps) {
  return (
    <View className="flex flex-col gap-2 p-4 bg-white rounded-lg shadow-sm">
      <Text className="text-lg font-semibold">{account.name}</Text>
      <Text className="text-sm">**** **** **** **** {account.mask}</Text>
    </View>
  );
}
