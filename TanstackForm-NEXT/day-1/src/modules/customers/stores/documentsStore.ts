import { DocumentRecord } from '@/types';

let documentsStore: DocumentRecord[] = [];

export const documentStore = {
  getAll: (): DocumentRecord[] => [...documentsStore],

  getByCustomerId: (id: number): DocumentRecord[] =>
    documentsStore.filter((r) => r.id === id),

  // Replaces all documents for a given customer id in one shot —
  // called on form submit with the full current document set.
  saveForCustomer: (id: number, docs: DocumentRecord[]): DocumentRecord[] => {
    documentsStore = [
      ...documentsStore.filter((r) => r.id !== id),
      ...docs,
    ];
    return documentsStore.filter((r) => r.id === id);
  },

  deleteForCustomer: (id: number): void => {
    documentsStore = documentsStore.filter((r) => r.id !== id);
  },

  deleteSlot: (id: number, slot: DocumentRecord['slot']): void => {
    documentsStore = documentsStore.filter(
      (r) => !(r.id === id && r.slot === slot)
    );
  },
};