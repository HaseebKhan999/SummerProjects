import { Customer, CustomerEndDateRecord, CustomerDetailsRecord, ProgressDetailsRecord } from '@/types';
import { DocumentRecord, DocumentDetailsRecord } from '@/types';
import { DOCUMENT_SLOT_CONFIGS } from '@/modules/customers/constants';
/**
 * Joins the basic Customer store with the CustomerEndDateRecord store by id,
 * producing the flattened record shape Table 1 (Customer Details) renders.
 *
 * Customers with no matching end-date record still appear, with the
 * end-date-sourced fields falling back to empty strings — this keeps the
 * table resilient to out-of-sync data rather than silently dropping rows.
 */
export const joinCustomerDetails = (
  customers: Customer[],
  endDateRecords: CustomerEndDateRecord[]
): CustomerDetailsRecord[] => {
  const endDateById = new Map(endDateRecords.map((r) => [r.id, r]));

  return customers.map((customer) => {
    const endDate = endDateById.get(customer.id);

    return {
      id:            customer.id,
      firstName:     customer.firstName,
      lastName:      customer.lastName,
      email:         customer.email,
      maritalStatus: customer.maritalStatus,
      gender:        customer.gender,
      country:       endDate?.country ?? '',
      city:          endDate?.city ?? '',
      address:       endDate?.address ?? '',
    };
  });
};

/**
 * Builds the Progress Details shape Table 2 renders. Joined purely by id
 * (uid) — no name fields are carried on this side.
 */
export const joinProgressDetails = (
  customers: Customer[],
  endDateRecords: CustomerEndDateRecord[]
): ProgressDetailsRecord[] => {
  const customerById = new Map(customers.map((c) => [c.id, c]));

  return endDateRecords.map((endDate) => {
    const customer = customerById.get(endDate.id);

    return {
      id:               endDate.id,
      status:           customer?.status ?? '',
      startDate:        customer?.startDate ?? '',
      estimatedEndDate: endDate.estimatedEndDate,
    };
  });
};


/**
 * Joins the basic Customer store with the DocumentRecord store by id,
 * producing one row per (customer, document slot) pair for the global
 * Documents table. Missing slots still appear with status 'Missing' so
 * the table reflects the full checklist per customer, not just uploads.
 */
export const joinDocumentDetails = (
  customers: Customer[],
  documentRecords: DocumentRecord[]
): DocumentDetailsRecord[] => {
  const docsByCustomerId = new Map<number, DocumentRecord[]>();
  documentRecords.forEach((doc) => {
    const existing = docsByCustomerId.get(doc.id) ?? [];
    docsByCustomerId.set(doc.id, [...existing, doc]);
  });

  const rows: DocumentDetailsRecord[] = [];

  customers.forEach((customer) => {
    const customerDocs = docsByCustomerId.get(customer.id) ?? [];

    DOCUMENT_SLOT_CONFIGS.forEach((config) => {
      const doc = customerDocs.find((d) => d.slot === config.slot);

      rows.push({
        id:           customer.id,
        customerName: `${customer.firstName} ${customer.lastName}`,
        slot:         config.slot,
        documentType: config.label,
        fileName:     doc?.fileName ?? '',
        status:       doc ? 'Uploaded' : 'Missing',
      });
    });
  });

  return rows;
};