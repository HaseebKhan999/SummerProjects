import type { CustomerTabProps } from "@/types";
import { DUMMY_CUSTOMERS } from "@/modules/customers/constants/customers.data";

export function CustomerEditTab({ customerId }: CustomerTabProps) {
  const customer = DUMMY_CUSTOMERS.find((c) => c.id === customerId);

  if (!customer) return <p>Customer not found.</p>;

  return (
    <form className="customer-edit-tab">
      <label className="customer-edit-field">
        <span className="customer-edit-label">Name</span>
        <input className="customer-edit-input" defaultValue={customer.name} />
      </label>
      <label className="customer-edit-field">
        <span className="customer-edit-label">Email</span>
        <input className="customer-edit-input" defaultValue={customer.email} />
      </label>
      <label className="customer-edit-field">
        <span className="customer-edit-label">Phone</span>
        <input className="customer-edit-input" defaultValue={customer.phone} />
      </label>
      {/* TODO: wire to TanStack Form + Zod validation, per your day-1 pattern */}
    </form>
  );
}