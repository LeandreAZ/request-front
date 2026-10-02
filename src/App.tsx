import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import LoginPage from "./pages/LoginPage";
import HuntsPage from "./pages/HuntsPage";

export default function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/hunts" element={<HuntsPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
