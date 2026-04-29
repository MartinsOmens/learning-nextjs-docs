import React from "react";

const skeleton = () => {
  return <div></div>;
};

export const RevenueChartSkeleton = () => {
  return (
    <div className="w-full rounded-xl bg-white p-4 shadow-sm animate-pulse">
      {/* Title */}
      <div className="mb-4 h-6 bg-gray-200 rounded w-32"></div>

      {/* Chart placeholder */}
      <div className="w-full h-64 bg-gray-100 rounded-lg flex items-end gap-2 px-4">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="flex-1 bg-gray-300 rounded-t"
            style={{ height: `${Math.random() * 200 + 40}px` }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export const LatestInvoicesSkeleton = () => {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm animate-pulse">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="h-6 bg-gray-200 rounded w-40"></div>
        <div className="h-4 bg-gray-200 rounded w-16"></div>
      </div>

      {/* Invoice rows */}
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg border border-gray-100 p-3"
          >
            {/* Left side: avatar + info */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-200"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-3 bg-gray-200 rounded w-16"></div>
              </div>
            </div>

            {/* Right side: amount + status */}
            <div className="text-right space-y-2">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
              <div className="h-6 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CardSkeleton = () => {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100 animate-pulse">
      {/* Top row */}
      <div className="flex items-center justify-between">
        <div className="h-4 bg-gray-200 rounded w-20"></div>
        <div className="h-6 bg-gray-200 rounded-full w-16"></div>
      </div>

      {/* Main value */}
      <div className="mt-4">
        <div className="h-8 bg-gray-200 rounded w-24"></div>
      </div>

      {/* Footer hint */}
      <div className="mt-2 h-3 bg-gray-200 rounded w-28"></div>
    </div>
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-12 bg-gray-200 rounded"></div>
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );
};

export default skeleton;
