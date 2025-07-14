import CashAvailable from "./_components/CashAvailable";
import { getLocations } from "../_actions/locations";
import LocationTable from "./_components/LocationTable";
import { getCash } from "../_actions/cash";
// import PayoutTable from "./_components/PayoutTable";
// import { getPayouts } from "../_actions/payouts";

export default async function Dashboard() {
  const locations = await getLocations(10);
  // const payouts = await getPayouts(7);
  const cash = await getCash();

  return (
    <main className="flex flex-col gap-6 max-w-7xl mx-auto p-4">
      <CashAvailable cash={cash} />
      <LocationTable locations={locations} />
      {/* <PayoutTable payouts={payouts} /> */}
    </main>
  );
}
