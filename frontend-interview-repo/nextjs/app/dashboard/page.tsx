import { Suspense } from "react";
import { DashboardFilters } from "./DashboardFilters";

async function getRevenue() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { amount: 125000 };
}

async function Revenue() {
  const revenue = await getRevenue();
  return <p>Revenue: ${revenue.amount}</p>;
}

export default function DashboardPage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <DashboardFilters />
      <Suspense fallback={<p>Loading revenue...</p>}>
        <Revenue />
      </Suspense>
    </main>
  );
}
