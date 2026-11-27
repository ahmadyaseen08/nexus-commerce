import { useCallback } from 'react';
import { useCrm } from '../context/CrmContext';
import { inquiryService } from '../services/inquiryService';

// Service saves the message; then React state refreshes in this tab.
export function useSubmitInquiry() {
  const { refresh } = useCrm();
  return useCallback(
    (info) => {
      const result = inquiryService.create(info);
      if (result.ok) refresh();
      return result;
    },
    [refresh]
  );
}
