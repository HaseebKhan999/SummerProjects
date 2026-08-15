"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { EyeIcon, EditIcon, TrashIcon } from "@/assets/icons";
import type { Customer } from "@/modules/customers/constants/customers.data";

interface GetCustomerColumnsArgs {
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export function getCustomerColumns({
  onView,
  onEdit,
  onDelete,
}: GetCustomerColumnsArgs): ColumnDef<Customer, any>[] {
  return [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "status", header: "Status" },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="customer-table-actions">
          <button
            type="button"
            className="customer-table-action-btn"
            onClick={() => onView(row.original)}
            aria-label="View customer"
          >
            <EyeIcon />
          </button>
          <button
            type="button"
            className="customer-table-action-btn"
            onClick={() => onEdit(row.original)}
            aria-label="Edit customer"
          >
            <EditIcon />
          </button>
          <button
            type="button"
            className="customer-table-action-btn"
            onClick={() => onDelete(row.original)}
            aria-label="Delete customer"
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ];
}