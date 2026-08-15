import { Customer, CustomerFormData, CustomerEndDateData, CustomerEndDateRecord } from '@/types';
import { customerStore, endDateStore } from '../stores/customerStore';
import { DocumentRecord } from '@/types';
import { documentStore } from '../stores/documentsStore';

const delay = (ms: number = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// ── Basic API ─────────────────────────────────────────────────────────

export const customersApi = {
  getAll: async (): Promise<Customer[]> => {
    await delay();
    return customerStore.getAll();
  },

  getById: async (id: number): Promise<Customer | undefined> => {
    await delay();
    return customerStore.getById(id);
  },

  create: async (id: number, data: CustomerFormData): Promise<Customer> => {
    await delay();
    return customerStore.create(id, data);
  },

  update: async (id: number, data: CustomerFormData): Promise<Customer> => {
    await delay();
    return customerStore.update(id, data);
  },

  delete: async (id: number): Promise<void> => {
    await delay();
    customerStore.delete(id);
  },
};

// ── End date API ──────────────────────────────────────────────────────
// Joined to the basic store purely by id — no name fields passed through.

export const endDateApi = {
  getAll: async (): Promise<CustomerEndDateRecord[]> => {
    await delay();
    return endDateStore.getAll();
  },

  getById: async (id: number): Promise<CustomerEndDateRecord | undefined> => {
    await delay();
    return endDateStore.getById(id);
  },

  create: async (id: number, data: CustomerEndDateData): Promise<CustomerEndDateRecord> => {
    await delay();
    return endDateStore.create(id, data);
  },

  update: async (id: number, data: CustomerEndDateData): Promise<CustomerEndDateRecord> => {
    await delay();
    return endDateStore.update(id, data);
  },

  delete: async (id: number): Promise<void> => {
    await delay();
    endDateStore.delete(id);
  },
};

export const documentsApi = {
  getAll: async (): Promise<DocumentRecord[]> => {
    await delay();
    return documentStore.getAll();
  },

  getByCustomerId: async (id: number): Promise<DocumentRecord[]> => {
    await delay();
    return documentStore.getByCustomerId(id);
  },

  saveForCustomer: async (id: number, docs: DocumentRecord[]): Promise<DocumentRecord[]> => {
    await delay();
    return documentStore.saveForCustomer(id, docs);
  },

  deleteForCustomer: async (id: number): Promise<void> => {
    await delay();
    documentStore.deleteForCustomer(id);
  },
};
