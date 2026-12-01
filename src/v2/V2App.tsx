import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "@/v2/pages/Home";
import Dienstleistungen from "@/v2/pages/Dienstleistungen";
import ServiceDetail from "@/v2/pages/ServiceDetail";
import UeberUns from "@/v2/pages/UeberUns";
import Referenzen from "@/v2/pages/Referenzen";
import Karriere from "@/v2/pages/Karriere";
import Kontakt from "@/v2/pages/Kontakt";
import BefiSoft from "@/v2/pages/BefiSoft";
import Impressum from "@/v2/pages/Impressum";

const V2App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dienstleistungen" element={<Dienstleistungen />} />
      <Route path="/dienstleistungen/:slug" element={<ServiceDetail />} />
      <Route path="/ueber-uns" element={<UeberUns />} />
      <Route path="/referenzen" element={<Referenzen />} />
      <Route path="/karriere" element={<Karriere />} />
      <Route path="/kontakt" element={<Kontakt />} />
      <Route path="/befi-soft" element={<BefiSoft />} />
      <Route path="/impressum" element={<Impressum />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

export default V2App;
