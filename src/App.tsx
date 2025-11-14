import { Route, Routes } from "react-router-dom";
import Layout from "./layout/Layout";
import ToursPage from "./pages/tours/ToursPage";
import WalletPage from "./pages/wallet/WalletPage";
import NotifPage from "./pages/Notifications/NotifPage";
import SupportPage from "./pages/Support/SupportPage";
import ChatPage from "./pages/chat/ChatPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/tours" element={<ToursPage />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/notifications" element={<NotifPage />} />
        <Route path="/tickets" element={<SupportPage />} />
        <Route path="/tickets/:id" element={<ChatPage />} />
      </Route>
    </Routes>
  );
}

export default App;
