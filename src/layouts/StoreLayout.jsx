import { Outlet } from 'react-router-dom';
import Navbar from '../components/store/Navbar';
import Footer from '../components/store/Footer';
import './StoreLayout.css';

export default function StoreLayout() {
  return (
    <div className="store-layout">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="store-layout__main container">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
