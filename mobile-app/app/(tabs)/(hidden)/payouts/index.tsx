import { View, Text, ScrollView, Pressable } from "react-native";
import { getPayouts } from "@/services/payouts";
import { Payout } from "@/types/Payout";
import { useState, useEffect, useCallback } from "react";
import { capitalizeFirstLetter, formatCurrency } from "@/lib/utils";
import Loading from "@/components/new_loading";
import { useFocusEffect, useRouter, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Calendar, DollarSign } from "lucide-react-native";

export default function Payouts() {
  const { from } = useLocalSearchParams<{ from?: string }>();
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const fetchPayouts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPayouts(20); // Get more payouts for the full page
      setPayouts(data || []);
    } catch (err) {
      console.error("Error fetching payouts:", err);
      setError(err instanceof Error ? err.message : "Failed to load payouts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPayouts();
  }, [fetchPayouts]);

  // Refetch when screen gains focus
  useFocusEffect(
    useCallback(() => {
      fetchPayouts();
    }, [fetchPayouts])
  );

  // Format date consistently
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Get status styling
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-100";
      case "pending":
        return "bg-yellow-100";
      case "failed":
        return "bg-red-100";
      default:
        return "bg-gray-100";
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Loading />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-red-500 text-center text-lg mb-4">
          Error loading payouts
        </Text>
        <Text className="text-gray-600 text-center">{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 py-6 bg-white border-b border-gray-100">
        <Pressable
          onPress={() => {
            if (from === "account") {
              router.push("/account");
            } else {
              router.push("/home");
            }
          }}
          className="w-10 h-10 bg-white rounded-full shadow-sm items-center justify-center border border-gray-200 mr-4"
        >
          <ArrowLeft size={20} color="black" />
        </Pressable>
        <Text className="text-2xl font-bold text-gray-900">Payouts</Text>
      </View>

      {payouts.length === 0 ? (
        <View className="flex-1 justify-center items-center p-8">
          <DollarSign size={64} color="#E5E7EB" />
          <Text className="text-xl font-semibold text-gray-500 mt-4 mb-2">
            No payouts yet
          </Text>
          <Text className="text-gray-400 text-center">
            Your payouts will appear here once you start earning cashback
          </Text>
        </View>
      ) : (
        <ScrollView className="flex-1">
          <View className="p-4">
            {/* Summary Card */}
            <View className="bg-[#ea3b5e] rounded-2xl p-6 mb-6 shadow-sm">
              <Text className="text-white text-lg font-semibold mb-2">
                Total Payouts
              </Text>
              <Text className="text-white text-3xl font-bold">
                {formatCurrency(
                  payouts.reduce((sum, payout) => sum + payout.amount, 0)
                )}
              </Text>
              <Text className="text-white opacity-80 text-sm mt-1">
                {payouts.length} payout{payouts.length !== 1 ? "s" : ""}
              </Text>
            </View>

            {/* Payouts List */}
            <View className="flex flex-col gap-4">
              {payouts.map((payout) => (
                <Pressable
                  key={payout.id}
                  onPress={() =>
                    router.push(`/(hidden)/payouts/${payout.id}` as any)
                  }
                  className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm active:bg-gray-50"
                >
                  <View className="flex-row items-center justify-between">
                    {/* Left side - Date and Amount */}
                    <View className="flex-1">
                      <View className="flex-row items-center mb-1">
                        <Calendar size={16} color="#6B7280" />
                        <Text className="text-gray-600 text-sm ml-2">
                          {formatDate(payout.payout_date)}
                        </Text>
                      </View>
                      <Text className="text-xl font-bold text-gray-900">
                        {formatCurrency(payout.amount)}
                      </Text>
                      <Text className="text-gray-500 text-sm">
                        Payout #{payout.id}
                      </Text>
                    </View>

                    {/* Right side - Status */}
                    <View className="items-end">
                      <View
                        className={`${getStatusBgColor(
                          payout.status
                        )} rounded-full px-3 py-1`}
                      >
                        <Text
                          className={`${getStatusColor(
                            payout.status
                          )} font-semibold text-sm`}
                        >
                          {capitalizeFirstLetter(payout.status)}
                        </Text>
                      </View>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}
