import { History, Recycle, Scale, Wallet } from "lucide-react";

import StatCard from "../components/StatCard";
import {
  formatCurrency,
  initialNasabah,
  initialTransaksi,
} from "../data/bankSampah";
import useLocalStorage from "../hooks/useLocalStorage";

export default function PortalWarga({ user }) {
  const [nasabah] = useLocalStorage("bank-sampah-nasabah", initialNasabah);
  const [transaksi] = useLocalStorage("bank-sampah-transaksi", initialTransaksi);

  const profile = nasabah.find((item) => item.nama === user.nasabahName) || nasabah[0];
  const riwayat = transaksi.filter((item) => item.nasabah === profile.nama);
  const totalBerat = riwayat.reduce((total, item) => total + Number(item.berat), 0);
  const totalSetoran = riwayat.reduce((total, item) => total + Number(item.total), 0);

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">Portal warga</p>
          <h1>Halo, {profile.nama}</h1>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard icon={Wallet} title="Saldo Tabungan" value={formatCurrency(profile.saldo)} tone="green" />
        <StatCard icon={Scale} title="Total Berat" value={`${totalBerat} kg`} tone="amber" />
        <StatCard icon={Recycle} title="Nilai Setoran" value={formatCurrency(totalSetoran)} tone="blue" />
        <StatCard icon={History} title="Jumlah Transaksi" value={riwayat.length} tone="red" />
      </div>

      <section className="content-panel">
        <div className="section-header">
          <div>
            <h2>Profil Nasabah</h2>
            <p>Informasi akun warga yang terhubung dengan data nasabah.</p>
          </div>
        </div>

        <div className="profile-grid">
          <div>
            <span>Kode Nasabah</span>
            <strong>{profile.kode}</strong>
          </div>
          <div>
            <span>No. HP</span>
            <strong>{profile.noHp}</strong>
          </div>
          <div>
            <span>Alamat</span>
            <strong>{profile.alamat}</strong>
          </div>
          <div>
            <span>Status</span>
            <strong>{profile.status}</strong>
          </div>
        </div>
      </section>

      <section className="content-panel">
        <div className="section-header">
          <div>
            <h2>Riwayat Setoran Saya</h2>
            <p>{riwayat.length} transaksi tercatat</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Jenis</th>
                <th>Berat</th>
                <th>Harga</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {riwayat.map((item) => (
                <tr key={item.id}>
                  <td>{item.tanggal}</td>
                  <td>{item.jenis}</td>
                  <td>{item.berat} kg</td>
                  <td>{formatCurrency(item.harga)}</td>
                  <td>{formatCurrency(item.total)}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
