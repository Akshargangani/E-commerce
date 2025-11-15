import React, { useMemo, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';

const Cart = () => {
  const history = useHistory();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart');
      setCartItems(raw ? JSON.parse(raw) : []);
    } catch (e) {
      setCartItems([]);
    }
  }, []);

  const saveCart = (items) => {
    try { localStorage.setItem('cart', JSON.stringify(items)); } catch {}
    setCartItems(items);
  };

  const handleRemove = (index) => {
    const next = cartItems.filter((_, i) => i !== index);
    saveCart(next);
  };

  const handleClear = () => {
    saveCart([]);
  };

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
    return { subtotal, total: subtotal };
  }, [cartItems]);

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', padding: '0 16px' }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <div style={{ padding: '24px', border: '1px solid #eee', borderRadius: 8 }}>
          <p>Your cart is empty.</p>
          <button onClick={() => history.push('/collection')} className="login-button">Continue Shopping</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }}>
          <div>
            {cartItems.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                {item.image && (
                  <img src={item.image} alt={item.name || 'Product'} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 6 }} />
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{item.name || 'Product'}</div>
                  <div style={{ color: '#666', fontSize: 14 }}>Qty: {item.quantity || 1}{item.size ? ` • Size: ${item.size}` : ''}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontWeight: 600 }}>₹{(((item.price || 0) * (item.quantity || 1)).toFixed(2))}</div>
                  <button className="icon-btn" onClick={() => handleRemove(idx)} style={{ border: '1px solid #ddd', padding: '6px 10px', borderRadius: 6 }}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <aside style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, height: 'fit-content' }}>
            <h3 style={{ marginTop: 0 }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span>Subtotal</span>
              <strong>₹{totals.subtotal.toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, paddingTop: 8, borderTop: '1px dashed #ddd' }}>
              <span>Total</span>
              <strong>₹{totals.total.toFixed(2)}</strong>
            </div>
            <button className="login-button" style={{ width: '100%', marginTop: 16 }} onClick={() => history.push('/checkout')}>Checkout</button>
            <button className="icon-btn" style={{ width: '100%', marginTop: 8, border: '1px solid #ddd', padding: '10px 12px', borderRadius: 6 }} onClick={handleClear}>Clear Cart</button>
            <button className="icon-btn" style={{ width: '100%', marginTop: 8 }} onClick={() => history.push('/collection')}>Continue Shopping</button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
