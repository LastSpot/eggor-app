import { PlaidAccount } from "@/types/Plaid";

export default function BankAccountCard({
  account,
  color,
}: {
  account: PlaidAccount;
  color: string;
}) {
  return (
    <div
      className="flex flex-col gap-2 border-2 rounded-md p-4"
      style={{ borderColor: color }}
    >
      <p className="text-lg font-bold">{account.official_name}</p>
      <p className="text-sm text-gray-500">**** {account.mask}</p>
    </div>
  );
}
