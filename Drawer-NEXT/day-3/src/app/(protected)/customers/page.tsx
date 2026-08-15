"use client";

import { useState } from "react";
import { CustomerTable } from "@/modules/customers/components/customer-table/CustomerTable";
import { CustomerDrawer } from "@/modules/customers/components/customer-drawer/CustomerDrawer";
import { ConfirmDialog } from "@/components/dialogs/ConfirmDialog";
import { DUMMY_CUSTOMERS, type Customer } from "@/modules/customers/constants/customers.data";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(DUMMY_CUSTOMERS);
  const [activeCustomerId, setActiveCustomerId] = useState<string | null>(null);
  const [drawerTab, setDrawerTab] = useState<string>("overview");
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);

  function handleView(customer: Customer) {
    setActiveCustomerId(customer.id);
    setDrawerTab("overview");
  }

  function handleEdit(customer: Customer) {
    setActiveCustomerId(customer.id);
    setDrawerTab("edit");
  }

  function handleDeleteRequest(customer: Customer) {
    setCustomerToDelete(customer);
  }

  function handleDeleteConfirm() {
    if (!customerToDelete) return;
    setCustomers((prev) => prev.filter((c) => c.id !== customerToDelete.id));
    setCustomerToDelete(null);
  }

  function handleDeleteCancel() {
    setCustomerToDelete(null);
  }

  return (
    <div className="customers-page">
      <h1 className="customers-page-title">Customers</h1>

      <CustomerTable
        customers={customers}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDeleteRequest}
      />

      {activeCustomerId && (
        <CustomerDrawer
          isOpen={!!activeCustomerId}
          onClose={() => setActiveCustomerId(null)}
          customerId={activeCustomerId}
          initialTab={drawerTab}
        />
      )}

      <ConfirmDialog
        isOpen={!!customerToDelete}
        title="Delete customer"
        message={`Are you sure you want to delete ${customerToDelete?.name}? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
}