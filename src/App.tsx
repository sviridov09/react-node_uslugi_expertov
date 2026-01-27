import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import FrontPage from './pages/FrontPage';
import Catalog from './pages/Catalog';
import ServicePage from './pages/Services';
import ContactsPage from './pages/Contacts';



const queryClient = new QueryClient();

function InnerApp() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow font-evolventa ">
        <Routes>
          <Route path="/" element={<FrontPage />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/services/:serviceId" element={<ServicePage />} />
          <Route path="/services/kontakty" element={<ContactsPage />} /> 
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <InnerApp />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
