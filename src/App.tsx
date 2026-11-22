import { Route, Routes } from "react-router-dom";
import RequireAuth from "./auth/RequireAuth";
import RequireGuest from "./auth/RequireGuest";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import HowPage from "./pages/HowPage";
import HuntCrewPage from "./pages/HuntCrewPage";
import HuntEndPage from "./pages/HuntEndPage";
import HuntRiddlePage from "./pages/HuntRiddlePage";
import HuntsPage from "./pages/HuntsPage";
import HuntStartPage from "./pages/HuntStartPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";
import RankingPage from "./pages/RankingPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowPage />} />
          <Route path="/hunts" element={<HuntsPage />} />
          <Route path="/hunts/:huntId/ranking" element={<RankingPage />} />
          <Route element={<RequireGuest />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route path="/hunts/:huntId/start" element={<HuntStartPage />} />
            <Route path="/hunts/:huntId/crew" element={<HuntCrewPage />} />
            <Route path="/hunts/:huntId/riddle" element={<HuntRiddlePage />} />
            <Route path="/hunts/:huntId/end" element={<HuntEndPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
