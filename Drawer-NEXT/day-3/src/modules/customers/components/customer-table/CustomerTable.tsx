"use client";

import { DataTable } from "@/components/data-table/DataTable";
import { getCustomerColumns } from "./customerColumns";
import type { Customer } from "@/modules/customers/constants/customers.data";

interface CustomerTableProps {
  customers: Customer[];
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export function CustomerTable({
  customers,
  onView,
  onEdit,
  onDelete,
}: CustomerTableProps) {
  const columns = getCustomerColumns({ onView, onEdit, onDelete });

  return <DataTable data={customers} columns={columns} />;
}