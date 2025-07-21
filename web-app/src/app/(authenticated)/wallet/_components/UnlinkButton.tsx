"use client";

import { Button } from "@/components/ui/button";
import { unlinkBank } from "../../_actions/plaid";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Link2Off } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function UnlinkButton({
  institution_id,
}: {
  institution_id: string;
}) {
  const router = useRouter();
  const handleUnlink = async () => {
    await unlinkBank(institution_id);
    router.refresh();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="link"
              size="icon"
              className="text-black cursor-pointer hover:no-underline"
            >
              <Link2Off className="size-4" color="red" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Unlink your bank account</p>
          </TooltipContent>
        </Tooltip>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Unlink Bank</DialogTitle>
          <DialogDescription>
            Are you sure you want to unlink this bank account?
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-2 mt-4">
          <DialogClose asChild>
            <Button type="button" variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </DialogClose>
          <Button
            variant="destructive"
            onClick={handleUnlink}
            className="cursor-pointer"
          >
            Unlink
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
