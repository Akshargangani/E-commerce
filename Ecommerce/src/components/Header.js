import React, { useState } from 'react';
import { NavLink, useHistory } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const history = useHistory();
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountHover, setAccountHover] = useState(false);
  const [searchHover, setSearchHover] = useState(false);

  const isAuthed = () => {
    try {
      return localStorage.getItem('isAuthenticated') === 'true';
    } catch (e) {
      return false;
    }
  };

  const handleAccountClick = () => {
    history.push('/login');
  };

  const handleSearchClick = () => {
    if (!isAuthed()) {
      history.push('/login');
      return;
    }
    setShowSearch(true);
  };

  const handleCartClick = () => {
    if (!isAuthed()) {
      history.push('/login');
      return;
    }
    history.push('/cart');
  };
  
  const handleSearchClose = () => {
    setShowSearch(false);
    setSearchQuery('');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Placeholder: you can navigate or filter based on searchQuery
    // For now, just close the bar
    setShowSearch(false);
  };

  return (
    <>
    <header className="site-header">
      <div className="brand">NovaWear<span className="dot">.</span></div>
      <nav className="main-nav">
        <NavLink exact to="/" activeClassName="active" className="nav-link">Home</NavLink>
        <NavLink to="/collection" activeClassName="active" className="nav-link">Collection</NavLink>
        <NavLink to="/about" activeClassName="active" className="nav-link">About</NavLink>
        <NavLink to="/contact" activeClassName="active" className="nav-link">Contact</NavLink>
        <NavLink to="/orders" activeClassName="active" className="nav-link">My Orders</NavLink>
      </nav>
      <div className="header-actions">
        <span
          onMouseEnter={() => setSearchHover(true)}
          onMouseLeave={() => setSearchHover(false)}
          style={{ display: 'inline-flex', alignItems: 'center' }}
        >
          <button className="icon-btn" aria-label="Search" onClick={handleSearchClick}>🔍</button>
          {searchHover && (
            <span style={{ fontSize: 12, color: '#555', marginLeft: 4 }}>search</span>
          )}
        </span>
        <span
          onMouseEnter={() => setAccountHover(true)}
          onMouseLeave={() => setAccountHover(false)}
          style={{ display: 'inline-flex', alignItems: 'center' }}
        >
          <button className="icon-btn" aria-label="Account" onClick={handleAccountClick}>👤</button>
          {accountHover && (
            <span style={{ fontSize: 12, color: '#555', marginLeft: 4 }}>login</span>
          )}
        </span>
        <button className="icon-btn" aria-label="Cart" onClick={handleCartClick}>🛒</button>
      </div>
    </header>
    {showSearch && (
      <div
        className="search-overlay"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          background: 'rgba(255,255,255,0.98)',
          borderBottom: '1px solid #eee',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 1000,
        }}
      >
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            style={{ flex: 1, padding: '10px 12px', fontSize: 16, border: '1px solid #ccc', borderRadius: 4 }}
          />
          <button type="submit" className="icon-btn" style={{ padding: '10px 14px' }}>Search</button>
        </form>
        <button className="icon-btn" onClick={handleSearchClose} aria-label="Close search" style={{ padding: '10px 14px' }}>✖</button>
      </div>
    )}
    </>
  );
};

export default Header;
