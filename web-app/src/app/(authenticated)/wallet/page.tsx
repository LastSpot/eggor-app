import { PlaidAccount } from "@/types/Plaid";
import { getPlaidAccounts } from "../_actions/plaid";
import PlaidAccountCard from "./_components/PlaidAccountCard";
import AddBankButton from "./_components/AddBankButton";

export default async function WalletPage() {
  const plaidData = await getPlaidAccounts();

  return (
    <div className="flex flex-col gap-4 mt-10 mx-20 w-full">
      <AddBankButton />
      <div className="grid flex-col grid-cols-2 gap-4">
        {plaidData.accounts.map((account: PlaidAccount) => (
          <PlaidAccountCard key={account.account_id} account={account} />
        ))}
      </div>
    </div>
  );
}
