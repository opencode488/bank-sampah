import { NavLink } from "react-router-dom";
import { BarChart3, LogOut, MapPinned, Recycle, ReceiptText, UserRound, Users, WalletCards } from "lucide-react";

import { getRoleLabel } from "../data/auth";

const menuItems = [
  { label: "Dashboard", path: "/", icon: BarChart3, roles: ["pengelola"] },
  { label: "Portal Saya", path: "/", icon: UserRound, roles: ["warga"] },
  { label: "Nasabah", path: "/nasabah", icon: Users, roles: ["pengelola"] },
  { label: "Jenis Sampah", path: "/jenis-sampah", icon: Recycle, roles: ["pengelola"] },
  { label: "Transaksi", path: "/transaksi", icon: ReceiptText, roles: ["pengelola"] },
  { label: "Peta Lokasi", path: "/peta", icon: MapPinned, roles: ["pengelola", "warga"] },
  { label: "Pengguna", path: "/pengguna", icon: WalletCards, roles: ["pengelola"] },
];

export default function Sidebar({ onLogout, user }) {
  const visibleMenu = menuItems.filter((item) => item.roles.includes(user.role));

  return (
    <aside className="sidebar">
      <div className="brand">
        <Recycle size={30} />
        <div>
          <h2>Bank Sampah</h2>
          <span>Admin Panel</span>
        </div>
      </div>

      <nav className="nav-menu">
        {visibleMenu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              end={item.path === "/"}
              key={item.path}
              to={item.path}
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-chip">
          <span>{getRoleLabel(user.role)}</span>
          <strong>{user.name}</strong>
        </div>
        <button className="logout-btn" onClick={onLogout} type="button">
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </aside>
  );
}
