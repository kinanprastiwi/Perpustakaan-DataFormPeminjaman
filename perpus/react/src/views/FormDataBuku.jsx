// src/views/FormDataBuku.jsx
import React from 'react';

const FormDataBuku = () => {
  const dataBuku = [
    {
      id: 1,
      judul: 'Pemrograman Dasar',
      pengarang: 'Mujahid',
      penerbit: 'Erlangga',
      bukuBaik: 20,
      bukuRusak: 1,
      jumlahBuku: 21
    },
    // Tambah data lain jika perlu
  ];

  return (
    <div className="form-data-buku">
      <h2>Data Buku</h2>
      <button style={{ marginBottom: '10px' }}>+ Tambah Buku</button>
      <table border="1" width="100%" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>No</th>
            <th>Judul Buku</th>
            <th>Pengarang</th>
            <th>Penerbit</th>
            <th>Buku Baik</th>
            <th>Buku Rusak</th>
            <th>Jumlah Buku</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {dataBuku.map((buku, index) => (
            <tr key={buku.id}>
              <td>{index + 1}</td>
              <td>{buku.judul}</td>
              <td>{buku.pengarang}</td>
              <td>{buku.penerbit}</td>
              <td>{buku.bukuBaik}</td>
              <td>{buku.bukuRusak}</td>
              <td>{buku.jumlahBuku}</td>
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
};

export default FormDataBuku;
