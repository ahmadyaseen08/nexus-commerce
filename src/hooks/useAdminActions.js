import { useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import { useCrm } from '../context/CrmContext';
import { orderService } from '../services/orderService';
import { customerService } from '../services/customerService';
import { inquiryService } from '../services/inquiryService';
import * as storage from '../services/storage';

// Services write to storage; then we refresh React state in this tab.
// (Other tabs update through the storage event.)
export function useAdminActions() {
  const { refresh: refreshStore } = useStore();
  const { refresh: refreshCrm } = useCrm();

  const refreshAll = useCallback(() => {
    refreshStore();
    refreshCrm();
  }, [refreshStore, refreshCrm]);

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      const result = orderService.updateStatus(orderId, status);
      refreshAll(); // stock and customer totals can change too
      return result;
    },
    [refreshAll]
  );

  const saveCustomerNotes = useCallback(
    (customerId, notes) => {
      const ok = customerService.updateNotes(customerId, notes);
      refreshCrm();
      return ok;
    },
    [refreshCrm]
  );

  const updateInquiry = useCallback(
    (inquiryId, changes) => {
      const result = inquiryService.update(inquiryId, changes);
      refreshCrm();
      return result;
    },
    [refreshCrm]
  );

  const resetDemoData = useCallback(() => {
    storage.resetDemoData();
    refreshAll();
  }, [refreshAll]);

  return { updateOrderStatus, saveCustomerNotes, updateInquiry, resetDemoData };
}
