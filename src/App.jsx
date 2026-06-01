import { Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import Scan from "./pages/Scan.jsx";
import Analyzing from "./pages/Analyzing.jsx";
import Result from "./pages/Result.jsx";
import Success from "./pages/Success.jsx";
import Log from "./pages/Log.jsx";
import Character from "./pages/Character.jsx";
import PetShop from "./pages/PetShop.jsx";
import { useKakaStore } from "./services/storage.js";

const pageTone = {
  "/": "home",
  "/scan": "scan",
  "/analyzing": "analyzing",
  "/result": "result",
  "/success": "success",
  "/log": "log",
  "/character": "character",
  "/pet-shop": "character",
};

export default function App() {
  const location = useLocation();
  const store = useKakaStore();
  const tone = pageTone[location.pathname] || "home";

  return (
    <AppLayout tone={tone}>
      <Routes>
        <Route path="/" element={<Home store={store} />} />
        <Route path="/scan" element={<Scan store={store} />} />
        <Route path="/analyzing" element={<Analyzing store={store} />} />
        <Route path="/result" element={<Result store={store} />} />
        <Route path="/success" element={<Success store={store} />} />
        <Route path="/log" element={<Log store={store} />} />
        <Route path="/character" element={<Character store={store} />} />
        <Route path="/pet-shop" element={<PetShop store={store} />} />
      </Routes>
    </AppLayout>
  );
}
