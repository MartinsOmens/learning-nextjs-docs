

type Invoice = {
  id: string;
  amount: number;
  date: string;
  status: "paid" | "pending";
  customers?: {
    name: string;
  };
};

export default async function LatestInvoices({latestInvoices,}: {latestInvoices: Invoice[];}) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-700">Latest Invoices</h2>
        <span className="text-sm text-gray-400">View all</span>
      </div>

      {/* List */}
      <div className="space-y-4">
        {latestInvoices.map((invoice) => (
          <div
            key={invoice.id}
            className="flex items-center justify-between rounded-lg border border-gray-100 p-3 hover:bg-gray-50 transition"
          >
            {/* Left side: customer */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">
                {invoice.customers?.name?.charAt(0) ?? "?"}
              </div>

              <div>
                <p className="text-sm font-medium text-gray-800">
                  {invoice.customers?.name ?? "Unknown"}
                </p>
                <p className="text-xs text-gray-400">{invoice.date}</p>
              </div>
            </div>

            {/* Right side: amount + status */}
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                ${invoice.amount}
              </p>

              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  invoice.status === "paid"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {invoice.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
