import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RecruitmentPage from "./pages/RecruitmentPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recrutement" element={<RecruitmentPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;