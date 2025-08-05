// src/views/Dashboard.jsx
import React from 'react';
import './Dashboard.css'; // kita buat css terpisah biar rapi

export default function Dashboard() {
  const dataSummary = [
    { id: 1, title: 'Anggota', count: 2, color: '#00BCD4' },
    { id: 2, title: 'Buku', count: 3, color: '#4CAF50' },
    { id: 3, title: 'Peminjaman', count: 1, color: '#FFC107' },
  ];

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Rabu, 16 November 2022</p>

      <div className="card-container">
        {dataSummary.map((item) => (
          <div
            key={item.id}
            className="card"
            style={{ backgroundColor: item.color }}
          >
            <h3>{item.count}</h3>
            <p>{item.title}</p>
            <button>More Info</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3104/3104625.png"
          alt="perpus"
          width="80"
        />
        <h3>E - Perpus</h3>
        <p>
          Alamat: JL. Parakan Saat No. 20A | Email: contact@e-perpus.com | Nomor Telepon: 0222896492
        </p>
      </div>
    </div>
  );
}
