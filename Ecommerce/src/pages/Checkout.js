import React, { useMemo } from 'react';
import { useHistory } from 'react-router-dom';

const Checkout = () => {
  const history = useHistory();
  const cartItems = useMemo(() => {
    try {
      const raw = localStorage.getItem('cart');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);
  const subtotal = cartItems.reduce((s, it) => s + (it.price || 0) * (it.quantity || 1), 0);

  return (
    <main style={{ padding: '24px 16px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
        <section style={{ border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>DELIVERY INFORMATION</h3>
          <form onSubmit={(e)=>e.preventDefault()} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input placeholder="First name" required style={inputStyle} />
            <input placeholder="Last name" required style={inputStyle} />
            <input placeholder="Email address" type="email" required style={{...inputStyle, gridColumn:'1/3'}} />
            <input placeholder="Street" required style={{...inputStyle, gridColumn:'1/3'}} />
            <input placeholder="City" required style={inputStyle} />
            <input placeholder="State" required style={inputStyle} />
            <input placeholder="Zip Code" required style={inputStyle} />
            <input placeholder="Country" required style={inputStyle} />
            <input placeholder="Phone" type="tel" style={{...inputStyle, gridColumn:'1/3'}} />
          </form>
        </section>
        <aside style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, height: 'fit-content' }}>
          <h3 style={{ marginTop: 0 }}>CART TOTALS</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span>Subtotal</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span>Shipping</span>
            <strong>₹0</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed #ddd', paddingTop: 8 }}>
            <span>Total</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ marginBottom: 8, fontSize: 14 }}>PAYMENT METHOD</div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <input type="radio" name="pm" defaultChecked />
              <span>Stripe</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <input type="radio" name="pm" />
              <span>Afterpay</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" />
              <span>Cash on Delivery</span>
            </label>
          </div>
          <button className="login-button" style={{ width: '100%', marginTop: 16 }} onClick={()=>history.push('/orders')}>PLACE ORDER</button>
        </aside>
      </div>
    </main>
  );
};

const inputStyle = { padding: '10px 12px', border: '1px solid #ddd', borderRadius: 6, fontSize: 14 };

export default Checkout;
