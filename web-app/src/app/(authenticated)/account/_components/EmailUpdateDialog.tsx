"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { updateEmail } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface EmailUpdateDialogProps {
  currentEmail: string;
}

export default function EmailUpdateDialog({
  currentEmail,
}: EmailUpdateDialogProps) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(currentEmail);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (email === currentEmail) {
      toast.error("Please enter a different email address");
      return;
    }

    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      await updateEmail(email);
      toast.success(
        "Email updated successfully! Please check your new email for confirmation."
      );
      setOpen(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update email"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEmail(currentEmail);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className="flex flex-row gap-6 items-center border-b shadow-sm p-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <Mail className="w-8 h-8" color="#E63946" />
          <div className="flex flex-col gap-1 flex-1">
            <p className="text-sm font-medium">Email</p>
            <p className="text-sm">{currentEmail}</p>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Email Address</DialogTitle>
          <DialogDescription>
            Enter your new email address. You&apos;ll need to confirm the change
            via email.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">New Email Address</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your new email"
              required
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isLoading}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || email === currentEmail}
              className="bg-primary text-white hover:bg-primary/90 cursor-pointer"
            >
              {isLoading ? "Updating..." : "Update Email"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
