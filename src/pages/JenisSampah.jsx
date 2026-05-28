import { useMemo, useState } from "react";
import { Edit3, Plus, Search, Trash2, X } from "lucide-react";

import { formatCurrency, initialJenisSampah, nextId } from "../data/bankSampah";
import useLocalStorage from "../hooks/useLocalStorage";

const emptyForm = {
  kode: "",
  nama: "",
  kategori: "Plastik",
  harga: "",
  satuan: "kg",
  status: "Aktif",
};

export default function JenisSampah() {
  const [jenisSampah, setJenisSampah] = useLocalStorage("bank-sampah-jenis", initialJenisSampah);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");

  const filteredJenis = useMemo(() => {
    const keyword = query.toLowerCase();

    return jenisSampah.filter((item) =>
      [item.kode, item.nama, item.kategori, item.satuan, item.status]
        .join(" ")
        .toLowerCase()
        .includes(keyword),
    );
  }, [jenisSampah, query]);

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
      harga: Number(form.harga || 0),
    };

    if (editingId) {
      setJenisSampah((items) =>
        items.map((item) => (item.id === editingId ? { ...item, ...payload } : item)),
      );
    } else {
      setJenisSampah((items) => [...items, { id: nextId(items), ...payload }]);
    }

    resetForm();
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({
      kode: item.kode,
      nama: item.nama,
      kategori: item.kategori,
      harga: item.harga,
      satuan: item.satuan,
      status: item.status,
    });
  }

  function handleDelete(id) {
    const confirmed = window.confirm("Hapus jenis sampah ini?");

    if (confirmed) {
      setJenisSampah((items) => items.filter((item) => item.id !== id));
    }
  }

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">CRUD data master</p>
          <h1>Jenis Sampah</h1>
        </div>
      </div>

      <section className="form-panel">
        <div className="section-header">
          <div>
            <h2>{editingId ? "Edit Jenis Sampah" : "Tambah Jenis Sampah"}</h2>
            <p>Atur kategori, satuan, dan harga beli per jenis sampah.</p>
          </div>
        </div>

        <form className="crud-form" onSubmit={handleSubmit}>
          <label>
            Kode
            <input name="kode" onChange={handleChange} required value={form.kode} />
          </label>
          <label>
            Nama Sampah
            <input name="nama" onChange={handleChange} required value={form.nama} />
          </label>
          <label>
            Kategori
            <select name="kategori" onChange={handleChange} value={form.kategori}>
              <option>Plastik</option>
              <option>Kertas</option>
              <option>Logam</option>
              <option>Kaca</option>
              <option>Elektronik</option>
            </select>
          </label>
          <label>
            Harga
            <input min="0" name="harga" onChange={handleChange} required type="number" value={form.harga} />
          </label>
          <label>
            Satuan
            <select name="satuan" onChange={handleChange} value={form.satuan}>
              <option>kg</option>
              <option>pcs</option>
              <option>karung</option>
            </select>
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
            <h2>Daftar Jenis Sampah</h2>
            <p>{filteredJenis.length} data ditemukan</p>
          </div>
          <label className="search-box">
            <Search size={18} />
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari jenis sampah"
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
                <th>Kategori</th>
                <th>Harga</th>
                <th>Satuan</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredJenis.map((item) => (
                <tr key={item.id}>
                  <td>{item.kode}</td>
                  <td>{item.nama}</td>
                  <td>{item.kategori}</td>
                  <td>{formatCurrency(item.harga)}</td>
                  <td>{item.satuan}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button aria-label="Edit jenis sampah" onClick={() => handleEdit(item)} type="button">
                        <Edit3 size={16} />
                      </button>
                      <button aria-label="Hapus jenis sampah" onClick={() => handleDelete(item.id)} type="button">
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
