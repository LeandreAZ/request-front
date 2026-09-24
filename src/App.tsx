import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import HuntsPage from "./pages/HuntsPage";

export default function App() {
    return (
        <>
            <Header />
            <main className="main">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/hunts" element={<HuntsPage />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
}