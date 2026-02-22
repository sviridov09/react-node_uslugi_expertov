import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import TextEd from './components/testText';

import HouseBand from './pages/HouseBand';
import FrontPage from './pages/FrontPage';
import Catalog from './pages/Catalog';
import ContactsPage from './pages/Contacts';
import {ApartPage} from './pages/ApartPage';




const queryClient = new QueryClient();

function InnerApp() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow font-evolventa ">
        <Routes>
          <Route path="/" element={<FrontPage />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/services/kontakty" element={<ContactsPage />} /> 
          <Route path="/catalog/:name" element={<HouseBand />} />
          <Route path="/textEd" element={<TextEd/>} />
          <Route path="/catalog/:name/:apartmentName" element={<ApartPage />} />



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
