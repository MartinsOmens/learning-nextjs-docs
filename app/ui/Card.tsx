type CardProps = {
  title: string;
  value: number | string;
  type: "collected" | "pending" | "invoices" | "customers";
};

const typeStyles = {
  collected: "text-green-600 bg-green-50",
  pending: "text-yellow-600 bg-yellow-50",
  invoices: "text-blue-600 bg-blue-50",
  customers: "text-purple-600 bg-purple-50",
};

export default function Card({ title, value, type }: CardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
      
      {/* Top row */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>

        <div className={`rounded-full px-2 py-1 text-xs ${typeStyles[type]}`}>
          {type}
        </div>
      </div>

      {/* Main value */}
      <div className="mt-4">
        <p className="text-2xl font-semibold text-gray-900">
          {value}
        </p>
      </div>

      {/* Optional footer hint */}
      <p className="mt-2 text-xs text-gray-400">
        Updated just now
      </p>
    </div>
  );
}