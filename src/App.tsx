import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CoresPage } from './pages/CoresPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { IsaPage } from './pages/IsaPage';
import { InstructionsPage } from './pages/InstructionsPage';
import { AbiPage } from './pages/AbiPage';
import { BusesPage } from './pages/BusesPage';
import { ChipletsPage } from './pages/ChipletsPage';
import { LicensingPage } from './pages/LicensingPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/cores" element={<CoresPage />} />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/isa" element={<IsaPage />} />
          <Route path="/instructions" element={<InstructionsPage />} />
          <Route path="/abi" element={<AbiPage />} />
          <Route path="/buses" element={<BusesPage />} />
          <Route path="/chiplets" element={<ChipletsPage />} />
          <Route path="/licensing" element={<LicensingPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
