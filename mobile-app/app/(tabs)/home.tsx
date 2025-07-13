import { View, Text, ScrollView } from "react-native";
import { PiggyBank, CircleQuestionMark } from "lucide-react-native";
import useAuth from "@/hooks/useAuth";
import NearbyLocationsTable from "@/components/locations/NearbyLocationsTable";
import { formatCurrency } from "@/lib/utils";
import { useCash } from "@/hooks/useCash";
// import { useEffect } from "react";

export default function Home() {
  const { user } = useAuth();
  const name = user?.user_metadata.display_name.split(" ")[0];
  const cash = useCash();

  // useEffect(() => {
  //   const testNetworkConnectivity = async () => {
  //     try {
  //       const response = await fetch("https://httpbin.org/get");
  //       const data = await response.json();
  //       console.log("Network test successful:", data);
  //       Alert.alert("Success", "Network is working");
  //     } catch (error) {
  //       console.error("Network test failed:", error);
  //       Alert.alert("Error", `Network test failed: ${error.message}`);
  //     }
  //   };
  //   testNetworkConnectivity();
  // }, []);

  return (
    <ScrollView className="flex flex-col flex-1 bg-white p-2 gap-10">
      <View className="flex-row items-center w-full p-2 gap-4">
        <PiggyBank size={36} color="#e11d48" />
        <Text className="text-xl font-bold border-2 border-[#E63946] text-[#E63946] rounded-3xl gap-2 p-2">
          {formatCurrency(cash || 0)}
        </Text>
        <View className="flex-1" />
        <CircleQuestionMark size={36} color="#E63946" />
      </View>
      <Text className="text-5xl font-bold mt-8">
        <Text className="text-black">Hey, </Text>
        <Text className="text-[#E63946]">{name}</Text>
      </Text>
      <NearbyLocationsTable />
    </ScrollView>
  );
}
