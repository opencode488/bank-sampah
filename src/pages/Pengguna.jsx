export default function Pengguna() {
  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">Akses sistem</p>
          <h1>Manajemen Pengguna</h1>
        </div>
      </div>

      <section className="content-panel">
        <div className="section-header">
          <div>
            <h2>Daftar Admin</h2>
            <p>Contoh akun pengelola bank sampah.</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Admin Utama</td>
                <td>admin@banksampah.local</td>
                <td>Super Admin</td>
                <td>
                  <span className="status aktif">Aktif</span>
                </td>
              </tr>
              <tr>
                <td>Petugas Setoran</td>
                <td>petugas@banksampah.local</td>
                <td>Operator</td>
                <td>
                  <span className="status aktif">Aktif</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
