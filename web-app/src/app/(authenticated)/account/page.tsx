import { getUser } from "../_actions/user";
import Image from "next/image";
import {
  Mail,
  FileText,
  ShieldCheck,
  Settings,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import Logout from "@/components/auth/Logout";

export default async function AccountPage() {
  const user = await getUser();

  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto p-4">
      <div className="flex flex-col gap-4 items-center justify-center">
        <h1 className="text-2xl font-bold">Account</h1>
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt={user.name || "User Avatar"}
            width={100}
            height={100}
            className="rounded-full"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center text-2xl font-bold">
            {user.name?.split(" ")[0]?.charAt(0) || ""}
            {user.name?.split(" ")[1]?.charAt(0) || ""}
          </div>
        )}
        <h2 className="text-2xl font-bold">{user.name}</h2>
      </div>
      <div className="flex flex-col gap-4 ml-50 mr-50">
        {/* Email */}
        {user.provider === "google" ? (
          <Link
            href="https://myaccount.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-row gap-6 items-center border-b shadow-sm p-4"
          >
            <Mail className="w-8 h-8" color="#E63946" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">Email</p>
              <p className="text-sm">{user.email}</p>
            </div>
          </Link>
        ) : (
          <div className="flex flex-row gap-6 items-center border-b shadow-sm p-4">
            <Mail className="w-8 h-8" color="#E63946" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">Email</p>
              <p className="text-sm">{user.email}</p>
            </div>
          </div>
        )}
        {/* Settings */}
        <Link
          href="/settings"
          className="flex flex-row gap-6 items-center border-b shadow-sm p-4"
        >
          <Settings className="w-8 h-8" color="#E63946" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">Settings</p>
          </div>
        </Link>
        {/* Terms of Service */}
        <Link
          href="#"
          className="flex flex-row gap-6 items-center border-b shadow-sm p-4"
        >
          <FileText className="w-8 h-8" color="#E63946" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">Terms of Service</p>
          </div>
        </Link>
        {/* Privacy Policy */}
        <Link
          href="https://eggor.framer.website/legal/privacy-policy"
          className="flex flex-row gap-6 items-center border-b shadow-sm p-4"
        >
          <ShieldCheck className="w-8 h-8" color="#E63946" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">Privacy Policy</p>
          </div>
        </Link>
        {/* Feedback */}
        <Link
          href="#"
          className="flex flex-row gap-6 items-center border-b shadow-sm p-4"
        >
          <MessageCircle className="w-8 h-8" color="#E63946" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">Feedback</p>
          </div>
        </Link>
        {/* Logout */}
        <Logout />
      </div>
    </div>
  );
}
