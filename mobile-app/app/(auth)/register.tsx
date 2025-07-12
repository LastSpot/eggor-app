import RegisterForm from "~/components/auth/RegisterForm";
import { View, Text } from "react-native";

export default function Register() {
  return (
    <View className="flex flex-col flex-1 bg-white p-2 gap-8 items-center justify-center">
      <RegisterForm />
      <Text className="text-center text-gray-500 text-sm w-3/4">
        By registering, you agree to our Terms of Service and Privacy Policy.
      </Text>
    </View>
  );
}
