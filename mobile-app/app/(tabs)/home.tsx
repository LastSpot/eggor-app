import { View, Text } from "react-native";
import { PiggyBank, CircleQuestionMark } from "lucide-react-native";
import useAuth from "@/hooks/useAuth";

export default function Home() {
  const { user } = useAuth();
  // const name = user?.name;

  return (
    <View className="flex flex-col flex-1 bg-white p-2 gap-8">
      <View className="flex-row items-center w-full p-2 gap-4">
        <PiggyBank size={36} color="black" />
        <Text className="text-xl font-bold border-2 rounded-3xl gap-2 p-2">
          $2.22
        </Text>
        <View className="flex-1" />
        <CircleQuestionMark size={36} color="black" />
      </View>
      <Text className="text-6xl font-bold">Hey, Michael</Text>
    </View>
  );
}
