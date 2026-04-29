// app/lib/placeholder-data.ts

export const customers = [
  {
    id: "cust_1",
    name: "John Doe",
    email: "john@email.com",
    image_url: "https://example.com/image.png",
  },

  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
  },
];

export const invoices = [
  {
    id: "inv_1",
    customer_id: "cust_1",
    amount: 666,
    status: "paid",
    date: "2024-01-01",
  },
  {
    id: "102",
    customer_id: "2",
    amount: 300,
    status: "pending",
    date: "2024-02-01",
  },
   {
    id: "102",
    customer_id: "2",
    amount: 300,
    status: "pending",
    date: "2024-02-01",
  },
];

export const users = [
  {
    id: "u1",
    name: "Admin User",
    email: "admin@example.com",
    password: "123456",
  },
];
