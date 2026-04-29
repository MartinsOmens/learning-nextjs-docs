import { fetchRevenue } from "../lib/data";
import Charts from "./Charts";

export default async function RevenueChart() {
  const revenue = await fetchRevenue();

  if (!revenue || revenue.length === 0) {
    return (
      <div className="w-full rounded-xl bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-400">Revenue</h2>
        <p className="mt-4 text-gray-400">No data available.</p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-400">Revenue</h2>

      {/* 👇 pass data to client component */}
      <div className="w-full h-64">
        <Charts revenue={revenue} />
      </div>
    </div>
  );
}