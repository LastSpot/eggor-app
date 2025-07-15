import { View, Text, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Payout } from "@/types/Payout";
import { useState, useEffect } from "react";
import { getPayout } from "@/services/payouts";
import { formatCurrency, capitalizeFirstLetter } from "@/lib/utils";
import Loading from "@/components/new_loading";
import { ArrowLeft } from "lucide-react-native";

export default function PayoutDetails() {
  const { payoutId, from } = useLocalSearchParams<{
    payoutId: string;
    from?: string;
  }>();
  const router = useRouter();
  const [payout, setPayout] = useState<Payout | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPayout = async () => {
      if (!payoutId) return;

      try {
        setLoading(true);
        setError(null);
        const data = await getPayout(payoutId as string);
        setPayout(data);
      } catch (err) {
        console.error("Error fetching payout:", err);
        setError(err instanceof Error ? err.message : "Failed to load payout");
      } finally {
        setLoading(false);
      }
    };

    fetchPayout();
  }, [payoutId]);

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
          Error loading payout
        </Text>
        <Text className="text-gray-600 text-center">{error}</Text>
      </View>
    );
  }

  if (!payout) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-gray-500 text-center text-lg">
          Payout not found
        </Text>
      </View>
    );
  }

  // Format the payout date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Get status color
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

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Back Button */}
      <View className="absolute left-4 z-10 mt-4 ml-2">
        <Pressable
          onPress={() => {
            if (from === "home") router.replace("/home");
            else router.back();
          }}
          className="w-10 h-10 bg-white rounded-full shadow-sm items-center justify-center border border-gray-200"
        >
          <ArrowLeft size={20} color="black" />
        </Pressable>
      </View>

      {/* Header */}
      <View className="items-center py-8 px-4">
        {/* Payout Amount */}
        <Text className="text-3xl font-bold text-[#E63946] text-center mb-4">
          {formatCurrency(payout.amount)}
        </Text>

        {/* Status Badge */}
        <View
          className={`${getStatusBgColor(
            payout.status
          )} rounded-full px-4 py-1`}
        >
          <Text
            className={`${getStatusColor(payout.status)} font-semibold text-lg`}
          >
            {capitalizeFirstLetter(payout.status)}
          </Text>
        </View>
      </View>

      {/* Content */}
      <View className="p-6">
        {/* Details Section */}
        <View className="mb-8">
          <Text className="text-xl font-bold mb-4">Payout Details</Text>

          {/* Payout ID */}
          <View className="flex-col p-4">
            <Text className="text-sm font-medium text-gray-500">Payout ID</Text>
            <Text className="text-lg text-gray-900">#{payout.id}</Text>
          </View>

          {/* Amount */}
          <View className="flex-col p-4">
            <Text className="text-sm font-medium text-gray-500">Amount</Text>
            <Text className="text-lg text-gray-900 font-semibold">
              {formatCurrency(payout.amount)}
            </Text>
          </View>

          {/* Payout Date */}
          <View className="flex-col p-4">
            <Text className="text-sm font-medium text-gray-500">
              Payout Date
            </Text>
            <Text className="text-lg text-gray-900">
              {formatDate(payout.payout_date)}
            </Text>
          </View>

          {/* Status */}
          <View className="flex-col p-4 rounded-lg">
            <Text className="text-sm font-medium text-gray-500">Status</Text>
            <Text
              className={`text-lg font-semibold ${getStatusColor(
                payout.status
              )}`}
            >
              {capitalizeFirstLetter(payout.status)}
            </Text>
          </View>
        </View>

        {/* How Payouts Work Section */}
        <View>
          <Text className="text-xl font-bold text-gray-900 mb-4">
            How Payouts Work
          </Text>
          <View className="space-y-3">
            <Text className="text-gray-700 leading-6">
              1. Earn cashback by making purchases at partner locations
            </Text>
            <Text className="text-gray-700 leading-6">
              2. Cashback accumulates in your wallet over time
            </Text>
            <Text className="text-gray-700 leading-6">
              3. Request a payout when you reach the minimum threshold
            </Text>
            <Text className="text-gray-700 leading-6">
              4. Funds are transferred to your linked bank account
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
