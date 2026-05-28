import { useMemo, useState } from "react";
import { Edit3, Plus, Search, Trash2, X } from "lucide-react";

import {
  formatCurrency,
  initialJenisSampah,
  initialNasabah,
  initialTransaksi,
  nextId,
} from "../data/bankSampah";
import useLocalStorage from "../hooks/useLocalStorage";

const emptyForm = {
  tanggal: new Date().toISOString().slice(0, 10),
  nasabah: "",
  jenis: "",
  berat: "",
  harga: "",
  status: "Diproses",
};

export default function Transaksi() {
  const [nasabah] = useLocalStorage("bank-sampah-nasabah", initialNasabah);
  const [jenisSampah] = useLocalStorage("bank-sampah-jenis", initialJenisSampah);
  const [transaksi, setTransaksi] = useLocalStorage("bank-sampah-transaksi", initialTransaksi);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");

  const filteredTransaksi = useMemo(() => {
    const keyword = query.toLowerCase();

    return transaksi.filter((item) =>
      [item.tanggal, item.nasabah, item.jenis, item.status]
        .join(" ")
        .toLowerCase()
        .includes(keyword),
    );
  }, [query, transaksi]);

  const totalPreview = Number(form.berat || 0) * Number(form.harga || 0);

  function handleChange(event) {
    const { name, value } = event.target;

    if (name === "jenis") {
      const selectedWaste = jenisSampah.find((item) => item.nama === value);
      setForm((current) => ({
        ...current,
        jenis: value,
        harga: selectedWaste ? selectedWaste.harga : "",
      }));
      return;
    }

    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const berat = Number(form.berat || 0);
    const harga = Number(form.harga || 0);
    const payload = {
      ...form,
      berat,
      harga,
      total: berat * harga,
    };

    if (editingId) {
      setTransaksi((items) =>
        items.map((item) => (item.id === editingId ? { ...item, ...payload } : item)),
      );
    } else {
      setTransaksi((items) => [...items, { id: nextId(items), ...payload }]);
    }

    resetForm();
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({
      tanggal: item.tanggal,
      nasabah: item.nasabah,
      jenis: item.jenis,
      berat: item.berat,
      harga: item.harga,
      status: item.status,
    });
  }

  function handleDelete(id) {
    const confirmed = window.confirm("Hapus transaksi setoran ini?");

    if (confirmed) {
      setTransaksi((items) => items.filter((item) => item.id !== id));
    }
  }

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">CRUD operasional</p>
          <h1>Transaksi Setoran</h1>
        </div>
      </div>

      <section className="form-panel">
        <div className="section-header">
          <div>
            <h2>{editingId ? "Edit Transaksi" : "Tambah Transaksi"}</h2>
            <p>Catat setoran sampah dan nilai tabungan nasabah.</p>
          </div>
          <div className="total-preview">
            <span>Total</span>
            <strong>{formatCurrency(totalPreview)}</strong>
          </div>
        </div>

        <form className="crud-form" onSubmit={handleSubmit}>
          <label>
            Tanggal
            <input name="tanggal" onChange={handleChange} required type="date" value={form.tanggal} />
          </label>
          <label>
            Nasabah
            <select name="nasabah" onChange={handleChange} required value={form.nasabah}>
              <option value="">Pilih nasabah</option>
              {nasabah.map((item) => (
                <option key={item.id} value={item.nama}>
                  {item.nama}
                </option>
              ))}
            </select>
          </label>
          <label>
            Jenis Sampah
            <select name="jenis" onChange={handleChange} required value={form.jenis}>
              <option value="">Pilih jenis</option>
              {jenisSampah.map((item) => (
                <option key={item.id} value={item.nama}>
                  {item.nama}
                </option>
              ))}
            </select>
          </label>
          <label>
            Berat
            <input min="0" name="berat" onChange={handleChange} required step="0.1" type="number" value={form.berat} />
          </label>
          <label>
            Harga
            <input min="0" name="harga" onChange={handleChange} required type="number" value={form.harga} />
          </label>
          <label>
            Status
            <select name="status" onChange={handleChange} value={form.status}>
              <option>Diproses</option>
              <option>Selesai</option>
              <option>Dibatalkan</option>
            </select>
          </label>

          <div className="form-actions">
            <button className="primary-btn" type="submit">
              <Plus size={18} />
              {editingId ? "Simpan" : "Tambah"}
            </button>
            {editingId ? (
              <button className="ghost-btn" onClick={resetForm} type="button">
                <X size={18} />
                Batal
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="content-panel">
        <div className="section-header">
          <div>
            <h2>Riwayat Setoran</h2>
            <p>{filteredTransaksi.length} transaksi ditemukan</p>
          </div>
          <label className="search-box">
            <Search size={18} />
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari transaksi"
              value={query}
            />
          </label>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Nasabah</th>
                <th>Jenis</th>
                <th>Berat</th>
                <th>Harga</th>
                <th>Total</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransaksi.map((item) => (
                <tr key={item.id}>
                  <td>{item.tanggal}</td>
                  <td>{item.nasabah}</td>
                  <td>{item.jenis}</td>
                  <td>{item.berat} kg</td>
                  <td>{formatCurrency(item.harga)}</td>
                  <td>{formatCurrency(item.total)}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button aria-label="Edit transaksi" onClick={() => handleEdit(item)} type="button">
                        <Edit3 size={16} />
                      </button>
                      <button aria-label="Hapus transaksi" onClick={() => handleDelete(item.id)} type="button">
                        <Trash2 size={16} />
                      </button>
                    </div>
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
