import { View, Text, ScrollView } from "react-native";
import { PiggyBank, CircleQuestionMark } from "lucide-react-native";
import useAuth from "@/hooks/useAuth";
import NearbyLocationsTable from "@/components/locations/NearbyLocationsTable";
import { formatCurrency } from "@/lib/utils";
import { useCash } from "@/hooks/useCash";

export default function Home() {
  const { user } = useAuth();
  const name = user?.user_metadata.display_name.split(" ")[0];
  const cash = useCash();

  return (
    <ScrollView className="flex flex-col flex-1 bg-white p-2 gap-10">
      <View className="flex-row items-center w-full p-2 gap-4">
        <PiggyBank size={36} color="black" />
        <Text className="text-xl font-bold border-2 rounded-3xl gap-2 p-2">
          {formatCurrency(cash || 0)}
        </Text>
        <View className="flex-1" />
        <CircleQuestionMark size={36} color="black" />
      </View>
      <Text className="text-5xl font-bold mt-8">Hey, {name}</Text>
      <NearbyLocationsTable />
    </ScrollView>
  );
}
