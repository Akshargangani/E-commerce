import React, { useMemo, useState } from 'react';

const mockOrders = [
  {
    id: 'ORD-1001',
    name: 'Mens Round Neck Pure Cotton T-shirt',
    qty: 2,
    size: 'L',
    price: 549,
    status: 'Ready to ship',
    date: '20 May, 2025',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'ORD-1000',
    name: 'Mens Round Neck Pure Cotton T-shirt',
    qty: 1,
    size: 'M',
    price: 549,
    status: 'Shipped',
    date: '17 May, 2025',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop',
  },
];

const Orders = () => {
  const [orders, setOrders] = useState(() => mockOrders.map(o => ({ ...o })));
  const [trackOpen, setTrackOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const requestReturn = (index) => {
    const o = orders[index];
    if (!o) return;
    const ok = window.confirm(`Return order ${o.id}?`);
    if (!ok) return;
    const next = orders.slice();
    next[index] = { ...o, status: 'Return requested' };
    setOrders(next);
  };

  const openTrack = (index) => {
    setActiveIndex(index);
    setTrackOpen(true);
  };

  const closeTrack = () => {
    setTrackOpen(false);
    setActiveIndex(-1);
  };

  return (
    <main style={{ padding: '24px 16px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h3 style={{ color: '#0a66c2', marginBottom: 16 }}>MY ORDERS</h3>
        <div style={{ border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
          {orders.map((o, idx) => (
            <div key={o.id} style={{ display: 'flex', gap: 16, padding: 12, alignItems: 'center', borderBottom: idx < orders.length - 1 ? '1px solid #f2f2f2' : 'none' }}>
              <img src={o.image} alt={o.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{o.name}</div>
                <div style={{ color: '#666', fontSize: 13 }}>₹{o.price}.00 • Quantity: {o.qty} • Size: {o.size}</div>
                <div style={{ color: '#888', fontSize: 12 }}>Date: {o.date}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: o.status === 'Return requested' ? '#f59e0b' : '#16a34a', fontSize: 12 }}>●</span>
                <span style={{ fontSize: 14, color: '#333' }}>{o.status}</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="icon-btn" onClick={() => openTrack(idx)} style={{ border: '1px solid #ddd', padding: '8px 12px', borderRadius: 6 }}>Track Order</button>
                <button
                  className="icon-btn"
                  onClick={() => requestReturn(idx)}
                  disabled={o.status === 'Return requested'}
                  style={{ border: '1px solid #ddd', padding: '8px 12px', borderRadius: 6, opacity: o.status === 'Return requested' ? 0.6 : 1 }}
                >
                  {o.status === 'Return requested' ? 'Return Requested' : 'Return'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Track modal */}
      {trackOpen && activeIndex > -1 && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
          }}
          onClick={closeTrack}
        >
          <div
            onClick={(e)=>e.stopPropagation()}
            style={{ background: '#fff', width: 520, maxWidth: '92%', borderRadius: 10, padding: 16, boxShadow: '0 8px 30px rgba(0,0,0,0.2)' }}
          >
            {(() => {
              const o = orders[activeIndex];
              const steps = [
                { label: 'Order placed', done: true },
                { label: 'Packed', done: true },
                { label: 'Shipped', done: ['Shipped','Ready to ship','Delivered'].includes(o.status) },
                { label: 'Out for delivery', done: ['Delivered'].includes(o.status) },
                { label: 'Delivered', done: o.status === 'Delivered' },
              ];
              return (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <h3 style={{ margin: 0 }}>Track Order</h3>
                    <button className="icon-btn" onClick={closeTrack} aria-label="Close" style={{ fontSize: 18 }}>✖</button>
                  </div>
                  <div style={{ color: '#555', marginBottom: 12 }}>Order ID: <strong>{o.id}</strong></div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                    <img src={o.image} alt={o.name} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 6 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600 }}>{o.name}</div>
                      <div style={{ color: '#666', fontSize: 13 }}>Qty: {o.qty} • Size: {o.size} • ₹{o.price}.00</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    {steps.map((s, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i<steps.length-1 ? '1px solid #f2f2f2' : 'none' }}>
                        <span style={{ fontSize: 12, color: s.done ? '#16a34a' : '#cbd5e1' }}>●</span>
                        <span style={{ color: s.done ? '#111' : '#999' }}>{s.label}</span>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </main>
  );
};

export default Orders;
