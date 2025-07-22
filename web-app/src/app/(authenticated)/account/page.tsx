import { getUser } from "../_actions/user";
import Image from "next/image";
import { FileText, ShieldCheck, MessageCircle } from "lucide-react";
import Link from "next/link";
import Logout from "@/components/auth/Logout";
import EmailUpdateDialog from "./_components/EmailUpdateDialog";
import PasswordUpdateDialog from "./_components/PasswordUpdateDialog";
import { getURL } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
      <div className="flex flex-col gap-4 md:max-w-4xl">
        {/* Email */}
        <EmailUpdateDialog currentEmail={user.email || ""} />
        {/* Password */}
        <PasswordUpdateDialog />
        {/* Settings */}
        {/* <Link
          href="/settings"
          className="flex flex-row gap-6 items-center border-b shadow-sm p-4"
        >
          <Settings className="w-8 h-8" color="#E63946" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">Settings</p>
          </div>
        </Link> */}
        {/* Terms of Service */}
        <Dialog>
          <DialogTrigger asChild>
            <div className="flex flex-row gap-6 items-center border-b shadow-sm p-4 cursor-pointer">
              <FileText className="w-8 h-8" color="#E63946" />
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Terms of Service</p>
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-6xl h-[90vh] flex flex-col">
            <DialogHeader>
              <DialogTitle>Terms of Service</DialogTitle>
            </DialogHeader>
            <iframe
              src={`${getURL()}/terms`}
              className="w-full h-full border-none"
            />
          </DialogContent>
        </Dialog>
        {/* Privacy Policy */}
        <Dialog>
          <DialogTrigger asChild>
            <div className="flex flex-row gap-6 items-center border-b shadow-sm p-4 cursor-pointer">
              <ShieldCheck className="w-8 h-8" color="#E63946" />
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Privacy Policy</p>
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-6xl h-[90vh] flex flex-col">
            <DialogHeader>
              <DialogTitle>Privacy Policy</DialogTitle>
            </DialogHeader>
            <iframe
              src={`${getURL()}/privacy`}
              className="w-full h-full border-none"
            />
          </DialogContent>
        </Dialog>
        {/* Feedback */}
        <Link
          href="https://eggor.framer.website/contact"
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
