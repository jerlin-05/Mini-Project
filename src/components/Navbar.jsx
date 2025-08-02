import React from 'react';

export default function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <h2>Food Order</h2>
      <div className="nav-links">
        <button onClick={() => setPage('home')}>Home</button>
        <button onClick={() => setPage('menu')}>Menu</button>
        <button onClick={() => setPage('about')}>About</button>
        <button onClick={() => setPage('contact')}>Contact</button>
        <button onClick={() => setPage('admin')}>Admin</button>
      </div>
    </nav>
  );
}
