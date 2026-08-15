import { useState, useCallback } from 'react';
import { useForm }               from '@tanstack/react-form';
import { TabId, DocumentFile, DocumentSlot } from '@/types';
import { customerProgressSchema }  from '../schemas/customerProgressSchema';
import { EMPTY_END_DATE_FORM, FORM_TABS } from '../constants';
import { CustomerEndDateData }     from '@/types';

export const useCustomerTabs = (initialEndDateValues?: CustomerEndDateData | null) => {
  const [activeTab, setActiveTab] = useState<TabId>('basic');

  // ── Documents state ───────────────────────────────────────────────
  const [documents, setDocuments] = useState<DocumentFile[]>([]);

  const addDocument = useCallback((doc: DocumentFile) => {
    setDocuments((prev) => {
      const exists = prev.findIndex((d) => d.slot === doc.slot);
      if (exists !== -1) {
        const updated = [...prev];
        updated[exists] = doc;
        return updated;
      }
      return [...prev, doc];
    });
  }, []);

  // Only revoke blob: URLs — base64 strings have no browser resource to free
  const removeDocument = useCallback((slot: DocumentSlot) => {
    setDocuments((prev) => {
      const doc = prev.find((d) => d.slot === slot);
      if (doc && doc.url.startsWith('blob:')) URL.revokeObjectURL(doc.url);
      return prev.filter((d) => d.slot !== slot);
    });
  }, []);

  const resetDocuments = useCallback(() => {
    setDocuments((prev) => {
      prev.forEach((d) => {
        if (d.url.startsWith('blob:')) URL.revokeObjectURL(d.url);
      });
      return [];
    });
  }, []);

  // Bulk-replace used when hydrating from the persisted store —
  // does not revoke URLs since they are base64 strings from the store.
  const setAllDocuments = useCallback((docs: DocumentFile[]) => {
    setDocuments(docs);
  }, []);

  // ── End date form ─────────────────────────────────────────────────
  const endDateForm = useForm({
    defaultValues: (initialEndDateValues ?? EMPTY_END_DATE_FORM) as CustomerEndDateData,
    validators:    { onChange: customerProgressSchema },
    onSubmit:      () => {},
  });

  const isFirstTab = activeTab === FORM_TABS[0].id;
  const isLastTab  = activeTab === FORM_TABS[FORM_TABS.length - 1].id;

  const goToTab   = (id: TabId) => setActiveTab(id);
  const goToFirst = ()          => setActiveTab(FORM_TABS[0].id);
  const goToLast  = ()          => setActiveTab(FORM_TABS[FORM_TABS.length - 1].id);

  const goToNext = () => {
    const i = FORM_TABS.findIndex((t) => t.id === activeTab);
    if (i < FORM_TABS.length - 1) setActiveTab(FORM_TABS[i + 1].id);
  };

  const goToPrev = () => {
    const i = FORM_TABS.findIndex((t) => t.id === activeTab);
    if (i > 0) setActiveTab(FORM_TABS[i - 1].id);
  };

  const resetEndDateForm = () => endDateForm.reset();

  return {
    activeTab,
    endDateForm,
    isFirstTab,
    isLastTab,
    documents,
    addDocument,
    removeDocument,
    resetDocuments,
    setAllDocuments,
    goToTab,
    goToFirst,
    goToLast,
    goToNext,
    goToPrev,
    resetEndDateForm,
  };
};