import AddBankButton from "./_components/AddBankButton";
import { getPlaidAccounts } from "../_actions/plaid";
import BankCollapse from "./_components/BankCollapse";
import { PlaidItem } from "@/types/Plaid";

export default async function WalletPage() {
  const plaidItems = await getPlaidAccounts();

  return (
    <div className="flex flex-col gap-4 mt-10 w-full max-w-xl mx-auto">
      <div className="flex flex-col gap-4 max-w-xl">
        {plaidItems.length > 0 ? (
          plaidItems.map((item: PlaidItem) => (
            <BankCollapse key={item.item_id} items={item} />
          ))
        ) : (
          <div className="flex flex-col gap-4 font-semibold">
            <p>Add a bank account to get started</p>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4 items-center justify-center text-center border-t border-gray-200 pt-4">
        <p className="text-sm text-gray-500 border-b border-gray-200 pb-4">
          Don&apos;t see your bank institution? Remember, you can add more bank
          account with existing institutions above.
        </p>
        <AddBankButton />
        <p className="text-xs text-gray-500 mt-2">
          Notes: always select all the accounts you want to connect regardless
          of session.
        </p>
      </div>
    </div>
  );
}
