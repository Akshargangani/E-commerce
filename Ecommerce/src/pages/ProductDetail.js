import React, { useMemo, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';

const MOCK_PRODUCTS = {
  '1': {
    id: '1',
    name: 'Men Round Neck Pure Cotton T-shirt',
    price: 149,
    rating: 4.5,
    reviews: 126,
    sizes: ['S','M','L','XL','XXL'],
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop'
    ],
    description: `Our premium cotton tee is crafted for breathable comfort and lasting durability.
    Lightweight, cool to touch, colorfast, soft classic fit, ribbed neckline.`,
  }
};

const ProductDetail = () => {
  const { id } = useParams();
  const history = useHistory();
  const product = useMemo(() => MOCK_PRODUCTS[id] || Object.values(MOCK_PRODUCTS)[0], [id]);
  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState(product.sizes?.[2] || 'M');
  const [qty, setQty] = useState(1);

  const addToCart = () => {
    try {
      const raw = localStorage.getItem('cart');
      const cart = raw ? JSON.parse(raw) : [];
      const existingIndex = cart.findIndex((i) => i.id === product.id && i.size === size);
      if (existingIndex >= 0) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + qty;
      } else {
        cart.push({ id: product.id, name: product.name, price: product.price, quantity: qty, size, image: product.images[0] });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch {}
    history.push('/cart');
  };

  return (
    <main style={{ padding: '24px 16px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Gallery */}
          <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {product.images.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`thumb-${idx}`}
                  onClick={() => setActiveImg(idx)}
                  style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 6, cursor: 'pointer', border: activeImg===idx ? '2px solid #0a66c2' : '1px solid #e5e5e5' }}
                />
              ))}
            </div>
            <div>
              <img src={product.images[activeImg]} alt={product.name} style={{ width: '100%', borderRadius: 8, objectFit: 'cover' }} />
            </div>
          </div>

          {/* Details */}
          <div>
            <h2 style={{ marginTop: 0 }}>{product.name}</h2>
            <div style={{ color: '#f39c12', fontSize: 14, marginBottom: 8 }}>★★★★★ <span style={{ color: '#555' }}>({product.reviews})</span></div>
            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>₹{product.price}</div>
            <p style={{ color: '#555', lineHeight: 1.7 }}>{product.description}</p>

            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 14, color: '#444', marginBottom: 8 }}>Select Size</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className="icon-btn"
                    style={{ padding: '8px 12px', border: size===s? '2px solid #111' : '1px solid #ddd', borderRadius: 6, background: '#fff' }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 16, alignItems: 'center' }}>
              <input type="number" min={1} value={qty} onChange={(e)=>setQty(Math.max(1, parseInt(e.target.value)||1))} style={{ width: 80, padding: '8px 10px', border: '1px solid #ddd', borderRadius: 6 }} />
              <button className="login-button" onClick={addToCart}>Add to Cart</button>
            </div>
          </div>
        </div>

        {/* Tabs placeholder */}
        <div style={{ marginTop: 28 }}>
          <div style={{ display: 'flex', gap: 12, borderBottom: '1px solid #eee', paddingBottom: 8, marginBottom: 12 }}>
            <strong>Description</strong>
            <span style={{ color: '#999' }}>|</span>
            <span style={{ color: '#555' }}>Reviews ( {product.reviews} )</span>
          </div>
          <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, color: '#555' }}>
            For our customers, we combine artistry and function to deliver the feeling and utility of premium, at a value you can feel. 
            Images are for illustration only; colors may vary slightly.
          </div>
        </div>

        {/* Related products placeholder */}
        <div style={{ marginTop: 36 }}>
          <h3 style={{ fontWeight: 500 }}>RELATED PRODUCTS</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
            {[...Array(5)].map((_, i) => (
              <div key={i} style={{ border: '1px solid #eee', borderRadius: 8, padding: 8, textAlign: 'center' }}>
                <img src={product.images[i % product.images.length]} alt={`rel-${i}`} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 6 }} />
                <div style={{ fontSize: 14, marginTop: 6 }}>Men Round Neck</div>
                <div style={{ color: '#666', fontSize: 13 }}>₹{product.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
