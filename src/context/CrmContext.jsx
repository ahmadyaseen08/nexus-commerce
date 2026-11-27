import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants';
import * as storage from '../services/storage';
import { customerService } from '../services/customerService';
import { orderService } from '../services/orderService';
import { inquiryService } from '../services/inquiryService';

const CrmContext = createContext(null);

export function CrmProvider({ children }) {
  const [customers, setCustomers] = useState(() => customerService.getAll());
  const [orders, setOrders] = useState(() => orderService.getAll());
  const [inquiries, setInquiries] = useState(() => inquiryService.getAll());

  useEffect(
    () =>
      storage.subscribe((key) => {
        if (key === null || key === STORAGE_KEYS.customers) setCustomers(customerService.getAll());
        if (key === null || key === STORAGE_KEYS.orders) setOrders(orderService.getAll());
        if (key === null || key === STORAGE_KEYS.inquiries) setInquiries(inquiryService.getAll());
      }),
    []
  );

  // Re-read everything after a service wrote to storage (e.g. checkout).
  const refresh = useCallback(() => {
    setCustomers(customerService.getAll());
    setOrders(orderService.getAll());
    setInquiries(inquiryService.getAll());
  }, []);

  const value = useMemo(
    () => ({ customers, orders, inquiries, refresh }),
    [customers, orders, inquiries, refresh]
  );
  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export function useCrm() {
  const ctx = useContext(CrmContext);
  if (!ctx) throw new Error('useCrm must be used inside <CrmProvider>');
  return ctx;
}
