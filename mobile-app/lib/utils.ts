import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Platform } from "react-native";
import * as Linking from "expo-linking";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getURL() {
  if (Platform.OS === "web") {
    const url = process.env.EXPO_PUBLIC_URL ?? "http://localhost:8081";
    return url.includes("localhost")
      ? `http://localhost:${process.env.PORT ?? 3000}`
      : url;
  }
  return Linking.createURL("/home");
}
