import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Nasabah from "./pages/Nasabah";
import JenisSampah from "./pages/JenisSampah";
import Transaksi from "./pages/Transaksi";
import Pengguna from "./pages/Pengguna";
import Login from "./pages/Login";
import PortalWarga from "./pages/PortalWarga";
import PetaLokasi from "./pages/PetaLokasi";

import Sidebar from "./components/Sidebar";

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem("bank-sampah-user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  function handleLogin(user) {
    const sessionUser = {
      id: user.id,
      name: user.name,
      role: user.role,
      nasabahName: user.nasabahName,
    };

    localStorage.setItem("bank-sampah-user", JSON.stringify(sessionUser));
    setCurrentUser(sessionUser);
  }

  function handleLogout() {
    localStorage.removeItem("bank-sampah-user");
    setCurrentUser(null);
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const isPengelola = currentUser.role === "pengelola";

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar onLogout={handleLogout} user={currentUser} />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={isPengelola ? <Dashboard /> : <PortalWarga user={currentUser} />}
            />
            {isPengelola ? (
              <>
                <Route path="/nasabah" element={<Nasabah />} />
                <Route path="/jenis-sampah" element={<JenisSampah />} />
                <Route path="/transaksi" element={<Transaksi />} />
                <Route path="/pengguna" element={<Pengguna />} />
              </>
            ) : null}
            <Route path="/peta" element={<PetaLokasi />} />
            <Route
              path="*"
              element={isPengelola ? <Dashboard /> : <PortalWarga user={currentUser} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
