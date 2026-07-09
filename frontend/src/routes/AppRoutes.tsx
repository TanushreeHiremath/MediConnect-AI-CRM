import { BrowserRouter, Routes, Route } from "react-router-dom";

import InteractionPage from "../pages/InteractionPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<InteractionPage />} />
      </Routes>
    </BrowserRouter>
  );
}