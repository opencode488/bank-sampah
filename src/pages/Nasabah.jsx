import { useMemo, useState } from "react";
import { Edit3, Plus, Search, Trash2, X } from "lucide-react";

import { formatCurrency, initialNasabah, nextId } from "../data/bankSampah";
import useLocalStorage from "../hooks/useLocalStorage";

const emptyForm = {
  kode: "",
  nama: "",
  noHp: "",
  alamat: "",
  saldo: "",
  status: "Aktif",
};

export default function Nasabah() {
  const [nasabah, setNasabah] = useLocalStorage("bank-sampah-nasabah", initialNasabah);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");

  const filteredNasabah = useMemo(() => {
    const keyword = query.toLowerCase();

    return nasabah.filter((item) =>
      [item.kode, item.nama, item.noHp, item.alamat, item.status]
        .join(" ")
        .toLowerCase()
        .includes(keyword),
    );
  }, [nasabah, query]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      ...form,
      saldo: Number(form.saldo || 0),
    };

    if (editingId) {
      setNasabah((items) =>
        items.map((item) => (item.id === editingId ? { ...item, ...payload } : item)),
      );
    } else {
      setNasabah((items) => [...items, { id: nextId(items), ...payload }]);
    }

    resetForm();
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({
      kode: item.kode,
      nama: item.nama,
      noHp: item.noHp,
      alamat: item.alamat,
      saldo: item.saldo,
      status: item.status,
    });
  }

  function handleDelete(id) {
    const confirmed = window.confirm("Hapus data nasabah ini?");

    if (confirmed) {
      setNasabah((items) => items.filter((item) => item.id !== id));
    }
  }

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">CRUD data master</p>
          <h1>Manajemen Nasabah</h1>
        </div>
      </div>

      <section className="form-panel">
        <div className="section-header">
          <div>
            <h2>{editingId ? "Edit Nasabah" : "Tambah Nasabah"}</h2>
            <p>Kelola identitas, status, dan saldo tabungan nasabah.</p>
          </div>
        </div>

        <form className="crud-form" onSubmit={handleSubmit}>
          <label>
            Kode
            <input name="kode" onChange={handleChange} required value={form.kode} />
          </label>
          <label>
            Nama
            <input name="nama" onChange={handleChange} required value={form.nama} />
          </label>
          <label>
            No. HP
            <input name="noHp" onChange={handleChange} required value={form.noHp} />
          </label>
          <label>
            Saldo
            <input min="0" name="saldo" onChange={handleChange} type="number" value={form.saldo} />
          </label>
          <label className="span-2">
            Alamat
            <input name="alamat" onChange={handleChange} required value={form.alamat} />
          </label>
          <label>
            Status
            <select name="status" onChange={handleChange} value={form.status}>
              <option>Aktif</option>
              <option>Nonaktif</option>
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
            <h2>Daftar Nasabah</h2>
            <p>{filteredNasabah.length} data ditemukan</p>
          </div>
          <label className="search-box">
            <Search size={18} />
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nasabah"
              value={query}
            />
          </label>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama</th>
                <th>No. HP</th>
                <th>Alamat</th>
                <th>Saldo</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredNasabah.map((item) => (
                <tr key={item.id}>
                  <td>{item.kode}</td>
                  <td>{item.nama}</td>
                  <td>{item.noHp}</td>
                  <td>{item.alamat}</td>
                  <td>{formatCurrency(item.saldo)}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button aria-label="Edit nasabah" onClick={() => handleEdit(item)} type="button">
                        <Edit3 size={16} />
                      </button>
                      <button aria-label="Hapus nasabah" onClick={() => handleDelete(item.id)} type="button">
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
