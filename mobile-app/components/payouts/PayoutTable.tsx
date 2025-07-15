import { useFocusEffect, Link } from "expo-router";
import { getPayouts } from "@/services/payouts";
import { PayoutWithLocation } from "@/types/Payout";
import { useState, useEffect, useCallback } from "react";
import { View, Text, ScrollView } from "react-native";
import PayoutCard from "./PayoutCard";

export default function PayoutTable() {
  const [payouts, setPayouts] = useState<PayoutWithLocation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPayouts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getPayouts(5);
      setPayouts(data || []);
    } catch (err) {
      console.error("Error fetching payouts:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchPayouts();
    }, [fetchPayouts])
  );

  return (
    <View className="mt-8">
      <Text className="text-3xl font-bold mb-4 text-[#E63946]">Payouts</Text>
      {payouts.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingHorizontal: 4 }}
        >
          {payouts.map((payout) => (
            <Link href={`/payouts/${payout.id}`} key={payout.id}>
              <PayoutCard payout={payout} />
            </Link>
          ))}
        </ScrollView>
      ) : (
        <Text>No payouts found</Text>
      )}
    </View>
  );
}
