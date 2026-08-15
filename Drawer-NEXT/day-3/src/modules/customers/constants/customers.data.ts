export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: "active" | "inactive";
}

export const DUMMY_CUSTOMERS: Customer[] = [
  { id: "1", name: "Ali Raza", email: "ali.raza@example.com", phone: "0301-1234567", status: "active" },
  { id: "2", name: "Sara Khan", email: "sara.khan@example.com", phone: "0322-9876543", status: "active" },
  { id: "3", name: "Bilal Ahmed", email: "bilal.ahmed@example.com", phone: "0345-4567890", status: "inactive" },
  { id: "4", name: "Ayesha Malik", email: "ayesha.malik@example.com", phone: "0333-1122334", status: "active" },
];