// --------------FETCH REVENUE DATA----------------

const revenue = [
  { month: 'Jan', revenue: 5000 },
  { month: 'Feb', revenue: 7000 },
  { month: 'Mar', revenue: 6500 },
  { month: 'Apr', revenue: 8000 },
  { month: 'May', revenue: 9000 },
];

export async function fetchRevenue() {
  console.log("Fetching revenue data...");

  // simulate 3-second delay
  await new Promise((resolve) => setTimeout(resolve, 3000));

  console.log("Data fetch completed after 3 seconds.");

  return revenue;
}

// --------------FETCH LATEST INVOICES----------------
import { supabase } from "../../lib/supabase";

export async function fetchLatestInvoices() {
  const { data, error } = await supabase
    .from("invoices")
    .select(`
      id,
      amount,
      date,
      status,
      customers (
        name
      )
    `)
    .order("date", { ascending: false })
    .limit(5);

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

export async function fetchCardData() {
  const { data, error } = await supabase.rpc("get_card_data");

  if (error) {
    console.error(error);
    return {
      numberOfInvoices: 0,
      numberOfCustomers: 0,
      totalPaidInvoices: 0,
      totalPendingInvoices: 0,
    };
  }

  const result = data[0];

  return {
    totalInvoices: result.total_invoices,
    totalCustomers: result.total_customers,
    totalPaid: result.total_paid,
    totalPending: result.total_pending,
  };
}