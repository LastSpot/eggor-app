import { PayoutWithLocation } from "@/types/Payout";
import { View, Text } from "react-native";
import LocationLogo from "../LocationLogo";
import { formatCurrency } from "@/lib/utils";

export default function PayoutCard({ payout }: { payout: PayoutWithLocation }) {
  return (
    <View className="flex-1 bg-white p-2 rounded-3xl gap-3">
      <View className="flex-row items-center gap-2">
        <LocationLogo logo_url={payout.locations.logo_url} size="small" />
      </View>
      <Text className="text-lg font-bold">{formatCurrency(payout.amount)}</Text>
    </View>
  );
}
