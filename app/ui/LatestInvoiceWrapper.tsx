import { fetchLatestInvoices } from "../lib/data";
import LatestInvoices from "./LatestInvoices";

export default async function LatestInvoiceWrapper() {
  const latestInvoices = await fetchLatestInvoices();
  return <LatestInvoices latestInvoices={latestInvoices} />;
}
