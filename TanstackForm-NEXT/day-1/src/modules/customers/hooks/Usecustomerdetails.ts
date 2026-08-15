import { useCustomersQuery }  from './useCustomersQuery';
import { useEndDateQuery }    from './useEndDateQuery';
import { useDocumentsQuery }  from './useDocumentsQuery';
import { joinCustomerDetails, joinProgressDetails, joinDocumentDetails } from '../../../lib/utils/joinCustomerData';

export const useCustomerDetails = () => {
  const {
    records:   customers,
    isLoading: isLoadingCustomers,
    isError:   isErrorCustomers,
  } = useCustomersQuery();

  const {
    endDateRecords,
    isLoading: isLoadingEndDate,
    isError:   isErrorEndDate,
  } = useEndDateQuery();

  const {
    documentRecords,
    isLoading: isLoadingDocuments,
    isError:   isErrorDocuments,
  } = useDocumentsQuery();

  const isLoading = isLoadingCustomers || isLoadingEndDate || isLoadingDocuments;
  const isError   = isErrorCustomers || isErrorEndDate || isErrorDocuments;

  const customerDetails = joinCustomerDetails(customers, endDateRecords);
  const progressDetails = joinProgressDetails(customers, endDateRecords);
  const documentDetails = joinDocumentDetails(customers, documentRecords);

  return {
    customerDetails,
    progressDetails,
    documentDetails,
    isLoading,
    isError,
  };
};