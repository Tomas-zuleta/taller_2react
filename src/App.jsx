import { Header } from './features/layout/components/Header';
import { Content } from './features/layout/components/Content';
import { Footer } from './features/layout/components/Footer';
import { Props } from './features/layout/components/Props';

import { HashRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <HashRouter>

      <Header />

      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/props" element={<Props />} />
        <Route path="/productos" element={<Content />} /> {/* 👈 agregado */}
      </Routes>

      <Footer />

    </HashRouter>
  );
}

export default App;