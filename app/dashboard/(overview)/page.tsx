import RevenueChart from "../../ui/RevenueChart";
import {
  RevenueChartSkeleton,
  LatestInvoicesSkeleton,
  CardSkeleton,
} from "../../ui/skeleton";
import { Suspense } from "react";
import LatestInvoiceWrapper from "../../ui/LatestInvoiceWrapper";
import CardWrapper from "../../ui/CardWrapper";

export default async function Page() {
  return (
    <main>
      <h1 className="mb-4 text-xl md:text-2xl ">Dashboard Section</h1>
      <Suspense
        fallback={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        }
      >
        <CardWrapper />
      </Suspense>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Revenue Chart */}
        <div className="lg:col-span-8">
          <Suspense fallback={<RevenueChartSkeleton />}>
            <RevenueChart />
          </Suspense>
        </div>

        {/* Latest Invoices */}
        <div className="lg:col-span-4">
          <Suspense fallback={<LatestInvoicesSkeleton />}>
            <LatestInvoiceWrapper />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
