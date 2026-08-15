import { useForm } from '@tanstack/react-form';
import { useRef, useState, useMemo, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Customer, CustomerFormData, CustomerEndDateData, FormMode, DocumentFile, DocumentRecord } from '@/types';
import { customerSchema }         from '@/modules/customers/schemas/customerSchema';
import { customerProgressSchema } from '@/modules/customers/schemas/customerProgressSchema';
import { EMPTY_FORM }             from '@/modules/customers/constants';
import { useCustomerMutations }   from './useCustomerMutations';
import { useEndDateMutations }    from './useEndDateMutations';
import { useCustomersQuery }      from './useCustomersQuery';
import { useEndDateQuery }        from './useEndDateQuery';
import { useDocumentsQuery }      from './useDocumentsQuery';
import { useDocumentMutations }   from './useDocumentMutations';
import { useCustomerTabs }        from './useCustomerTabs';
import { useCustomerNavigation }  from './useCustomerNavigation';

let recordIdCounter = 0;
const generateRecordId = (): number => {
  recordIdCounter += 1;
  return Date.now() * 1000 + recordIdCounter;
};

// Convert blob URL to base64 so it survives navigation and URL revocation
const blobUrlToBase64 = (blobUrl: string): Promise<string> =>
  new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.onload = () => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror  = reject;
      reader.readAsDataURL(xhr.response);
    };
    xhr.onerror = reject;
    xhr.open('GET', blobUrl);
    xhr.responseType = 'blob';
    xhr.send();
  });

const toDocumentRecord = async (id: number, doc: DocumentFile): Promise<DocumentRecord> => {
  // If already base64 (hydrated from store), use as-is — no conversion needed
  const url = doc.url.startsWith('blob:')
    ? await blobUrlToBase64(doc.url)
    : doc.url;

  return {
    id,
    slot:     doc.slot,
    title:    doc.title,
    fileName: doc.file.name,
    fileType: doc.file.type,
    fileSize: doc.file.size,
    url,
  };
};

export const useCustomerForm = () => {
  'use no memo';

  const router       = useRouter();
  const searchParams = useSearchParams();

  const { createCustomer, updateCustomer, deleteCustomer } = useCustomerMutations();
  const { createEndDate, updateEndDate, deleteEndDate }    = useEndDateMutations();
  const { saveDocuments, deleteDocuments }                 = useDocumentMutations();
  const { getCustomerFromCache, records, isLoading: isLoadingCustomers } = useCustomersQuery();
  const { getEndDateFromCache,   isLoading: isLoadingEndDate  }  = useEndDateQuery();
  const { getDocumentsFromCache, isLoading: isLoadingDocuments } = useDocumentsQuery();

  const id        = searchParams.get('id');
  const modeParam = searchParams.get('mode') as FormMode | null;

  const currentId = id ? Number(id) : null;

  const initialEndDateRecord = useMemo(() => {
    if (id) return getEndDateFromCache(Number(id)) ?? null;
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isLoadingEndDate]);

  const initialEndDateValues = useMemo((): CustomerEndDateData | null => {
    if (initialEndDateRecord) {
      const { id: _, ...fields } = initialEndDateRecord;
      return fields;
    }
    return null;
  }, [initialEndDateRecord]);

  const {
    activeTab,
    endDateForm,
    goToTab,
    goToFirst: goToFirstTab,
    goToLast:  goToLastTab,
    goToNext:  goToNextTab,
    goToPrev:  goToPrevTab,
    resetEndDateForm,
    documents,
    addDocument,
    removeDocument,
    resetDocuments,
    setAllDocuments,
  } = useCustomerTabs(initialEndDateValues);

  const initialRecord = useMemo(() => {
    if (id) return getCustomerFromCache(Number(id)) ?? null;
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isLoadingCustomers]);

  const initialValues = useMemo((): CustomerFormData => {
    if (initialRecord) {
      const { id: _, ...fields } = initialRecord;
      return fields;
    }
    return EMPTY_FORM as CustomerFormData;
  }, [initialRecord]);

  const [mode,         setMode]         = useState<FormMode>(modeParam ?? 'create');
  const [activeId,     setActiveId]     = useState<number | null>(initialRecord?.id ?? null);
  const [activeRecord, setActiveRecord] = useState<Customer | null>(initialRecord);

  // eslint-disable-next-line react-compiler/react-compiler
  useEffect(() => {
    if (modeParam) setMode(modeParam);
  }, [modeParam]);

  // eslint-disable-next-line react-compiler/react-compiler
  useEffect(() => {
    if (initialRecord && activeId !== initialRecord.id) {
      setActiveId(initialRecord.id);
      setActiveRecord(initialRecord);
    }
  }, [initialRecord]);

  const hydratedBasicIdRef     = useRef<number | null>(null);
  const hydratedEndDateIdRef   = useRef<number | null>(null);
  const hydratedDocumentsIdRef = useRef<number | null>(null);

  // eslint-disable-next-line react-compiler/react-compiler
  useEffect(() => {
    hydratedBasicIdRef.current     = null;
    hydratedEndDateIdRef.current   = null;
    hydratedDocumentsIdRef.current = null;
    resetDocuments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId]);

  const {
    isFirstRecord,
    isLastRecord,
    goToFirstRecord,
    goToLastRecord,
    goToNextRecord,
    goToPrevRecord,
  } = useCustomerNavigation(records, activeId);

  const isCreateMode = mode === 'create';

  const footerIsFirstTab = isCreateMode ? true : isFirstRecord;
  const footerIsLastTab  = isCreateMode ? true : isLastRecord;

  const footerGoToFirst = isCreateMode ? goToFirstTab : goToFirstRecord;
  const footerGoToLast  = isCreateMode ? goToLastTab  : goToLastRecord;
  const footerGoToNext  = isCreateMode ? goToNextTab  : goToNextRecord;
  const footerGoToPrev  = isCreateMode ? goToPrevTab  : goToPrevRecord;

  const basicTouchedRef   = useRef(false);
  const endDateTouchedRef = useRef(false);

  const [basicTouched,   setBasicTouched]   = useState(false);
  const [endDateTouched, setEndDateTouched] = useState(false);

  const setBasicTouchedSync = (val: boolean) => {
    basicTouchedRef.current = val;
    setBasicTouched(val);
  };

  const setEndDateTouchedSync = (val: boolean) => {
    endDateTouchedRef.current = val;
    setEndDateTouched(val);
  };

  const form = useForm({
    defaultValues: initialValues,
    validators:    { onChange: customerSchema },
    onSubmit: async ({ value }) => {
      const basicData   = value as CustomerFormData;
      const endDateData = endDateForm.state.values as CustomerEndDateData;

      if (mode === 'edit' && activeId !== null) {
        updateCustomer({ id: activeId, data: basicData });
        updateEndDate({ id: activeId, data: endDateData });
        // Convert blob URLs to base64 before persisting
        const docRecords = await Promise.all(
          documents.map((d) => toDocumentRecord(activeId, d))
        );
        saveDocuments({ id: activeId, docs: docRecords });
        setMode('view');
      } else {
        const newId = generateRecordId();
        createCustomer({ id: newId, data: basicData });
        createEndDate({ id: newId, data: endDateData });
        const docRecords = await Promise.all(
          documents.map((d) => toDocumentRecord(newId, d))
        );
        saveDocuments({ id: newId, docs: docRecords });
        form.reset();
        resetEndDateForm();
        resetDocuments();
        setBasicTouchedSync(false);
        setEndDateTouchedSync(false);
        goToFirstTab();
      }
    },
  });

  // eslint-disable-next-line react-compiler/react-compiler
  useEffect(() => {
    if (initialRecord && hydratedBasicIdRef.current !== initialRecord.id) {
      const { id: _, ...fields } = initialRecord;
      form.reset(fields);
      hydratedBasicIdRef.current = initialRecord.id;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialRecord]);

  // eslint-disable-next-line react-compiler/react-compiler
  useEffect(() => {
    if (
      activeTab === 'endDate' &&
      initialEndDateValues &&
      initialEndDateRecord &&
      hydratedEndDateIdRef.current !== initialEndDateRecord.id
    ) {
      endDateForm.reset(initialEndDateValues);
      hydratedEndDateIdRef.current = initialEndDateRecord.id;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, initialEndDateValues, initialEndDateRecord]);

  // eslint-disable-next-line react-compiler/react-compiler
  useEffect(() => {
    if (
      activeTab === 'documents' &&
      currentId !== null &&
      hydratedDocumentsIdRef.current !== currentId
    ) {
      const cached = getDocumentsFromCache(currentId);
      if (cached.length > 0) {
        const asDocumentFiles: DocumentFile[] = cached.map((r) => ({
          slot:  r.slot,
          title: r.title,
          // Reconstruct minimal File for name/type/size display
          file:  new File([], r.fileName, { type: r.fileType }),
          // base64 url works directly in <img src> and <iframe src>
          url:   r.url,
        }));
        setAllDocuments(asDocumentFiles);
      } else {
        resetDocuments();
      }
      hydratedDocumentsIdRef.current = currentId;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, currentId]);

  const handleSubmit = () => {
    const basicData   = form.state.values as CustomerFormData;
    const endDateData = endDateForm.state.values as CustomerEndDateData;

    const basicResult   = customerSchema.safeParse(basicData);
    const endDateResult = customerProgressSchema.safeParse(endDateData);

    if (!basicResult.success) {
      setBasicTouchedSync(true);
      goToTab('basic');
      return;
    }

    if (!endDateResult.success) {
      setEndDateTouchedSync(true);
      goToTab('endDate');
      return;
    }

    setBasicTouchedSync(false);
    setEndDateTouchedSync(false);
    form.handleSubmit();
  };

  const handleDiscard = () => {
    form.reset();
    resetEndDateForm();
    resetDocuments();
    setBasicTouchedSync(false);
    setEndDateTouchedSync(false);
    goToFirstTab();
  };

  const handleStartEdit = () => setMode('edit');

  const handleView = (record: { id: number }) => {
    router.push(`/customers/create?id=${record.id}&mode=view`);
  };

  const handleEdit = (record: { id: number }) => {
    router.push(`/customers/create?id=${record.id}&mode=edit`);
  };

  const handleCancelEdit = () => {
    if (activeRecord) {
      const { id, ...fields } = activeRecord;
      form.reset(fields);
    }
    if (initialEndDateValues) {
      endDateForm.reset(initialEndDateValues);
    }
    setMode('view');
  };

  const handleDelete = (id: number) => {
    deleteCustomer(id);
    deleteEndDate(id);
    deleteDocuments(id);
    if (activeId === id) {
      form.reset();
      resetEndDateForm();
      resetDocuments();
      setBasicTouchedSync(false);
      setEndDateTouchedSync(false);
      setMode('create');
      setActiveId(null);
      setActiveRecord(null);
      hydratedBasicIdRef.current     = null;
      hydratedEndDateIdRef.current   = null;
      hydratedDocumentsIdRef.current = null;
    }
  };

  return {
    form,
    endDateForm,
    mode,
    activeId,
    activeTab,
    isFirstTab: footerIsFirstTab,
    isLastTab:  footerIsLastTab,
    isLoading: isLoadingCustomers || isLoadingEndDate || isLoadingDocuments,
    basicTouched,
    endDateTouched,
    documents,
    addDocument,
    removeDocument,
    handleSubmit,
    handleDiscard,
    handleView,
    handleEdit,
    handleStartEdit,
    handleCancelEdit,
    handleDelete,
    goToTab,
    goToFirst: footerGoToFirst,
    goToLast:  footerGoToLast,
    goToNext:  footerGoToNext,
    goToPrev:  footerGoToPrev,
  };
};