// src/views/FormDataPeminjaman.jsx
import React from 'react';

const FormDataPeminjaman = () => {
  const dataPeminjaman = [
    {
      id: 1,
      namaAnggota: 'Muh. Nurfahman',
      judulBuku: 'Pemrograman Dasar',
      tglPinjam: '16-11-2022',
      tglKembali: '16-11-2022',
      kondisiPinjam: 'Baik',
      kondisiKembali: 'Baik',
      denda: 'Tidak ada'
    },
    // Tambah data lain jika perlu
  ];

  return (
    <div className="form-data-peminjaman">
      <h2>Data Peminjaman Buku</h2>
      <table border="1" width="100%" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Anggota</th>
            <th>Judul Buku</th>
            <th>Tanggal Peminjaman</th>
            <th>Tanggal Pengembalian</th>
            <th>Kondisi Buku Saat Dipinjam</th>
            <th>Kondisi Buku Saat Dikembalikan</th>
            <th>Denda</th>
          </tr>
        </thead>
        <tbody>
          {dataPeminjaman.map((pinjam, index) => (
            <tr key={pinjam.id}>
              <td>{index + 1}</td>
              <td>{pinjam.namaAnggota}</td>
              <td>{pinjam.judulBuku}</td>
              <td>{pinjam.tglPinjam}</td>
              <td>{pinjam.tglKembali}</td>
              <td>{pinjam.kondisiPinjam}</td>
              <td>{pinjam.kondisiKembali}</td>
              <td>{pinjam.denda}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FormDataPeminjaman;
