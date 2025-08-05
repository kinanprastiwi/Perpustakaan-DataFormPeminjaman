// src/views/Users.jsx
import React from 'react';

export default function Users() {
  const users = [
    {
      id: 1,
      kodeAnggota: 'AP001',
      nis: '123',
      nama: 'Gunawan',
      kelas: 'X - Administrasi Perkantoran',
      alamat: 'Bandung',
    },
    {
      id: 2,
      kodeAnggota: 'AP002',
      nis: '123456',
      nama: 'Muh. Nurfahman',
      kelas: 'X - Rekayasa Perangkat Lunak',
      alamat: 'Jl. Merdeka Raya',
    },
  ];

  return (
    <div className="form-data-anggota">
      <h2>Data Anggota</h2>
      <button style={{ marginBottom: '10px' }}>+ Tambah Anggota</button>
      <table border="1" width="100%" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>No</th>
            <th>Kode Anggota</th>
            <th>NIS</th>
            <th>Nama Lengkap</th>
            <th>Kelas</th>
            <th>Alamat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>
              <td>{user.kodeAnggota}</td>
              <td>{user.nis}</td>
              <td>{user.nama}</td>
              <td>{user.kelas}</td>
              <td>{user.alamat}</td>
              <td>
                <button>Edit</button>
                <button style={{ marginLeft: '5px' }}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
