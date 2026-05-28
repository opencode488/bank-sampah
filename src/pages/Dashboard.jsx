import { Recycle, Scale, Users, Wallet } from "lucide-react";

import StatCard from "../components/StatCard";
import {
  formatCurrency,
  initialJenisSampah,
  initialNasabah,
  initialTransaksi,
} from "../data/bankSampah";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Dashboard() {
  const [nasabah] = useLocalStorage("bank-sampah-nasabah", initialNasabah);
  const [jenisSampah] = useLocalStorage("bank-sampah-jenis", initialJenisSampah);
  const [transaksi] = useLocalStorage("bank-sampah-transaksi", initialTransaksi);

  const totalSaldo = nasabah.reduce((total, item) => total + Number(item.saldo), 0);
  const totalBerat = transaksi.reduce((total, item) => total + Number(item.berat), 0);
  const totalTransaksi = transaksi.reduce((total, item) => total + Number(item.total), 0);
  const latestTransactions = [...transaksi].slice(-5).reverse();

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">Ringkasan operasional</p>
          <h1>Dashboard Bank Sampah</h1>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard icon={Users} title="Total Nasabah" value={nasabah.length} tone="green" />
        <StatCard icon={Recycle} title="Jenis Sampah" value={jenisSampah.length} tone="blue" />
        <StatCard icon={Scale} title="Total Setoran" value={`${totalBerat} kg`} tone="amber" />
        <StatCard icon={Wallet} title="Saldo Nasabah" value={formatCurrency(totalSaldo)} tone="red" />
      </div>

      <section className="content-panel">
        <div className="section-header">
          <div>
            <h2>Transaksi Terbaru</h2>
            <p>Total nilai setoran: {formatCurrency(totalTransaksi)}</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Nasabah</th>
                <th>Jenis</th>
                <th>Berat</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {latestTransactions.map((item) => (
                <tr key={item.id}>
                  <td>{item.tanggal}</td>
                  <td>{item.nasabah}</td>
                  <td>{item.jenis}</td>
                  <td>{item.berat} kg</td>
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
