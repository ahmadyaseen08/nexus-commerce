import { useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import { useCrm } from '../context/CrmContext';
import { orderService } from '../services/orderService';

// The service does the work; this hook then refreshes React state in this tab.
// (Other tabs update through the storage event.)
export function useCheckout() {
  const { refresh: refreshStore } = useStore();
  const { refresh: refreshCrm } = useCrm();

  const placeOrder = useCallback(
    (info) => {
      const result = orderService.placeOrder(info);
      refreshStore(); // also shows the latest stock if checkout was refused
      if (result.ok) refreshCrm();
      return result;
    },
    [refreshStore, refreshCrm]
  );

  return { placeOrder };
}
