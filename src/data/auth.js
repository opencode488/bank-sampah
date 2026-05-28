export const demoUsers = [
  {
    id: 1,
    name: "Admin Pengelola",
    username: "pengelola",
    password: "admin123",
    role: "pengelola",
    nasabahName: null,
  },
  {
    id: 2,
    name: "Ayu Lestari",
    username: "warga",
    password: "warga123",
    role: "warga",
    nasabahName: "Ayu Lestari",
  },
];

export function getRoleLabel(role) {
  return role === "pengelola" ? "Pengelola" : "Warga";
}
