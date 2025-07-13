import { View, Text, ScrollView } from "react-native";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useAuth from "@/hooks/useAuth";
import Menu from "@/components/account/Menu";

export default function Account() {
  const { user } = useAuth();
  const userData = {
    id: user?.id || "",
    name: user?.user_metadata.display_name || "",
    email: user?.email || "",
    avatar: user?.user_metadata.avatar_url || "",
  };

  return (
    <ScrollView className="bg-white">
      <View className="flex flex-col flex-1 bg-white p-2 gap-2">
        <View className="items-center mb-12 gap-3">
          <Text className="text-2xl font-bold text-[#D2042D]">Account</Text>
          <Avatar alt="User Avatar" className="w-32 h-32 m-4">
            <AvatarImage source={{ uri: userData.avatar }} />
            <AvatarFallback className="border-2 bg-gray-100">
              <Text className="text-4xl font-bold">
                {userData.name.split(" ")[0]?.charAt(0) || ""}
                {userData.name.split(" ")[1]?.charAt(0) || ""}
              </Text>
            </AvatarFallback>
          </Avatar>
          <Text className="text-3xl font-bold">{userData.name}</Text>
        </View>
        <Menu user={userData} />
      </View>
    </ScrollView>
  );
}
