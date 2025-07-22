import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { unlinkBank } from "@/services/plaid";
import { Link2Off } from "lucide-react-native";
import { useState } from "react";
import { Text } from "react-native";

export default function UnlinkDialog({
  institution_id,
  onSuccess,
}: {
  institution_id: string;
  onSuccess: () => void;
}) {
  const [isLoading, setLoading] = useState(false);

  const handleUnlink = async () => {
    try {
      setLoading(true);
      await unlinkBank(institution_id);
      onSuccess();
    } catch (error) {
      console.error("Error unlinking institution", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" size="icon">
          <Link2Off color="#E63946" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-[#D2042D]">
            Are you absolutely sure?
          </DialogTitle>
        </DialogHeader>
        <DialogDescription>
          This action cannot be undone. This will permanently remove this bank
          and all of its associated accounts.
        </DialogDescription>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              variant="outline"
              className="bg-white text-black active:bg-white active:text-black"
            >
              <Text>Cancel</Text>
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              onPress={handleUnlink}
              className="bg-[#D2042D] active:bg-[#D2042D]"
              disabled={isLoading}
            >
              <Text className="text-white">
                {isLoading ? "Unlinking..." : "Unlink"}
              </Text>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
