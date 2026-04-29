import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { customers, invoices, users } from "@/lib/placeholder-data";

export async function GET() {
  try {
    // ======================
    // INSERT CUSTOMERS
    // ======================
    for (const customer of customers) {
      const { error } = await supabase.from("customers").insert(customer);
      if (error) throw error;
    }

    // ======================
    // INSERT INVOICES
    // ======================
    for (const invoice of invoices) {
      const { error } = await supabase.from("invoices").insert(invoice);
      if (error) throw error;
    }

    // ======================
    // INSERT USERS
    // ======================
    for (const user of users) {
      const { error } = await supabase.from("users").insert(user);
      if (error) throw error;
    }

    return NextResponse.json({
      message: "Database seeded successfully ✅",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Seeding failed ❌" },
      { status: 500 }
    );
  }
}