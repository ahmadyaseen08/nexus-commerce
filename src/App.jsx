import AppRoutes from './routes/AppRoutes';
import ErrorBoundary from './components/ui/ErrorBoundary';
import StorageWarning from './components/ui/StorageWarning';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider } from './context/StoreContext';
import { CrmProvider } from './context/CrmContext';

export default function App() {
  return (
    <ErrorBoundary>
      <StorageWarning />
      <AuthProvider>
        <StoreProvider>
          <CrmProvider>
            <AppRoutes />
          </CrmProvider>
        </StoreProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
