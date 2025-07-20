import { PlaidAccount } from "@/types/Plaid";

export default function BankAccountCard({
  account,
}: {
  account: PlaidAccount;
}) {
  return (
    <div className="flex flex-col gap-2 border-2 border-[#E63946] rounded-md p-4">
      <p className="text-lg font-bold">{account.official_name}</p>
      <p className="text-sm text-gray-500">**** {account.mask}</p>
    </div>
  );
}
