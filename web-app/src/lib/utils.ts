import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getEnviroment() {
  return process.env.NODE_ENV === "production" ? "prod" : "dev";
}

export function getURL() {
  const env = getEnviroment();
  if (env === "prod") {
    return `https://${process.env.NEXT_PUBLIC_SITE_URL}`;
  }
  return "http://localhost:3000";
}

export function capitalizeFirst(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function formatCurrency(amount: number) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function formatPercentage(amount: number) {
  // Round to one decimal place
  const rounded = Math.round(amount * 10) / 10;

  // Decide whether to show a decimal digit or not
  const hasFraction = rounded % 1 !== 0;

  const formatted = rounded.toLocaleString("en-US", {
    minimumFractionDigits: hasFraction ? 1 : 0,
    maximumFractionDigits: hasFraction ? 1 : 0,
  });

  return `${formatted}%`;
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function getStatusColor(status: string) {
  switch (status) {
    case "pending":
      return "bg-yellow-300 text-yellow-600";
    case "completed":
      return "bg-green-200 text-green-600";
    case "failed":
      return "bg-red-200 text-red-600";
    default:
      return "bg-gray-300 text-gray-600";
  }
}
