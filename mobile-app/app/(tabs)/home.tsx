import { View, Text, ScrollView } from "react-native";
import { PiggyBank, CircleQuestionMark } from "lucide-react-native";
import { useEffect, useState } from "react";
import useAuth from "@/hooks/useAuth";
import NearbyTable from "@/components/home/NearbyTable";
import { getCash } from "@/services/cash";
import { formatCurrency } from "@/lib/utils";

export default function Home() {
  const { user } = useAuth();
  const name = user?.user_metadata.display_name.split(" ")[0];
  const [totalCash, setTotalCash] = useState(0);

  useEffect(() => {
    const fetchCash = async () => {
      try {
        const data = await getCash();
        setTotalCash(data.total_cash || 0);
      } catch (error) {
        console.error("Error fetching cash:", error);
        setTotalCash(0);
      }
    };
    fetchCash();
  }, []);

  return (
    <ScrollView className="flex flex-col flex-1 bg-white p-2 gap-8">
      <View className="flex-row items-center w-full p-2 gap-4">
        <PiggyBank size={36} color="black" />
        <Text className="text-xl font-bold border-2 rounded-3xl gap-2 p-2">
          {formatCurrency(totalCash)}
        </Text>
        <View className="flex-1" />
        <CircleQuestionMark size={36} color="black" />
      </View>
      <Text className="text-6xl font-bold">Hey, {name}</Text>
      <NearbyTable />
    </ScrollView>
  );
}
