import React from "react";
import { View, Text } from "react-native";
import { PlaidAccount } from "@/types/Plaid";

export default function BankAccountCard({
  account,
  color,
}: {
  account: PlaidAccount;
  color: string;
}) {
  return (
    <View
      className="flex flex-col gap-2 p-4 bg-white rounded-3xl border-2"
      style={{ borderColor: color }}
    >
      <Text className="text-lg font-semibold">{account.name}</Text>
      <Text className="text-sm">**** **** **** **** {account.mask}</Text>
    </View>
  );
}
