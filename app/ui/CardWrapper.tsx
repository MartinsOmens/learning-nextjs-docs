import { fetchCardData } from "../lib/data";
import Card from "./Card";

export default async function CardWrapper() {
  const cardData = await fetchCardData();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <Card
        title="Collected"
        value={cardData.totalPaid ?? 0}
        type="collected"
      />

      <Card title="Pending" value={cardData.totalPending ?? 0} type="pending" />

      <Card
        title="Total Invoices"
        value={cardData.totalInvoices ?? 0}
        type="invoices"
      />

      <Card
        title="Total Customers"
        value={cardData.totalCustomers ?? 0}
        type="customers"
      />
    </div>
  );
}

