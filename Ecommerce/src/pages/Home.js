import React, { useState } from 'react';

const Home = () => {
  const [heroError, setHeroError] = useState(false);
  const primaryHero = "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80";
  const fallbackHero = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80";
  const [heroSrc, setHeroSrc] = useState(primaryHero);
  const [triedFallback, setTriedFallback] = useState(false);
  return (
    <main style={{ padding: '24px 16px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Hero - single large image */}
        <section style={{ marginBottom: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 16, alignItems: 'stretch' }}>
            <div style={{ background: '#f9f9f9', borderRadius: 8, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ letterSpacing: 1, color: '#999', fontSize: 13 }}>INTRODUCING</div>
              <h1 style={{ margin: '8px 0 6px', fontWeight: 500 }}>Latest Arrivals</h1>
              <p style={{ color: '#555' }}>Elevate your everyday essentials with premium fabrics and timeless silhouettes.</p>
              <a href="/collection" className="login-button" style={{ width: 'fit-content', marginTop: 10, textDecoration: 'none', display: 'inline-block', padding: '10px 14px' }}>Shop Now</a>
            </div>
            {heroError ? (
              <div style={{
                width: '100%',
                height: 320,
                borderRadius: 8,
                border: '1px dashed #e0e0e0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#b00020',
                background: '#fff7f7',
                textAlign: 'center',
                padding: 16
              }}>
                Failed to load hero image. Please check your internet connection or image URL.
              </div>
            ) : (
              <img
                src={heroSrc}
                alt="Hero"
                style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 8 }}
                onError={() => {
                  if (!triedFallback) {
                    setTriedFallback(true);
                    setHeroSrc(fallbackHero);
                  } else {
                    setHeroError(true);
                  }
                }}
              />
            )}
          </div>
        </section>

        {/* Latest Collections */}
        <section style={{ marginBottom: 28 }}>
          <h3 style={{ fontWeight: 500, marginBottom: 12, textAlign: 'center' }}>LATEST COLLECTIONS</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 12 }}>
            {[
              { id: '1', name: 'Men Round Neck Tee', price: 149, img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop' },
              { id: '2', name: 'Classic Black Tee', price: 129, img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop' },
              { id: '4', name: 'Women Pink Hoodie', price: 499, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop' },
              { id: '5', name: 'Women Beige Shirt', price: 349, img: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop' },
              { id: '7', name: 'Kids Blue Tee', price: 199, img: 'https://images.unsplash.com/photo-1516570161787-2fd917215a3d?q=80&w=800&auto=format&fit=crop' },
              { id: '3', name: 'Casual Green Tee', price: 139, img: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800&auto=format&fit=crop' },
              { id: '8', name: 'Kids Green Joggers', price: 279, img: 'https://images.unsplash.com/photo-1600697395544-c4c7b1db062a?q=80&w=800&auto=format&fit=crop' },
              { id: '9', name: 'Kids Pink Hoodie', price: 329, img: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=800&auto=format&fit=crop' },
              { id: '10', name: 'Men White Tee', price: 159, img: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=800&auto=format&fit=crop' },
              { id: '11', name: 'Men Casual Tee', price: 169, img: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800&auto=format&fit=crop' },
            ].map(p => (
              <article key={p.id} style={{ border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{ width: '100%', height: 160, objectFit: 'cover' }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image+unavailable';
                  }}
                />
                <div style={{ padding: 10 }}>
                  <div style={{ fontSize: 14, height: 36, overflow: 'hidden' }}>{p.name}</div>
                  <div style={{ color: '#666', fontSize: 13 }}>₹{p.price}</div>
                  <a href={`/product/1`} className="login-button" style={{ display: 'inline-block', marginTop: 8, padding: '8px 10px', textDecoration: 'none' }}>View</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Best Seller */}
        <section style={{ marginBottom: 28 }}>
          <h3 style={{ fontWeight: 500, marginBottom: 12, textAlign: 'center' }}>BEST SELLER</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 12 }}>
            {[
              { id: 'b1', name: 'Beige Shirt', price: 349, img: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop' },
              { id: 'b2', name: 'Black Tee', price: 129, img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop' },
              { id: 'b3', name: 'White Tee', price: 149, img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop' },
              { id: 'b4', name: 'Pink Hoodie', price: 499, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop' },
              { id: 'b5', name: 'Green Tee', price: 139, img: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800&auto=format&fit=crop' },
            ].map(p => (
              <article key={p.id} style={{ border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
                <div style={{ padding: 10 }}>
                  <div style={{ fontSize: 14, height: 36, overflow: 'hidden' }}>{p.name}</div>
                  <div style={{ color: '#666', fontSize: 13 }}>₹{p.price}</div>
                  <a href={`/product/1`} className="login-button" style={{ display: 'inline-block', marginTop: 8, padding: '8px 10px', textDecoration: 'none' }}>View</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Features */}
        <section style={{ margin: '20px 0 28px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <div style={{ textAlign: 'center', border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 24 }}>🚚</div>
            <div style={{ fontWeight: 600 }}>Free Shipping</div>
            <div style={{ color: '#666', fontSize: 13 }}>On all orders over ₹999</div>
          </div>
          <div style={{ textAlign: 'center', border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 24 }}>↩️</div>
            <div style={{ fontWeight: 600 }}>Easy Returns</div>
            <div style={{ color: '#666', fontSize: 13 }}>30-day return policy</div>
          </div>
          <div style={{ textAlign: 'center', border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 24 }}>🕒</div>
            <div style={{ fontWeight: 600 }}>24/7 Support</div>
            <div style={{ color: '#666', fontSize: 13 }}>We’re here to help</div>
          </div>
          <div style={{ textAlign: 'center', border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 24 }}>🔒</div>
            <div style={{ fontWeight: 600 }}>Secure Checkout</div>
            <div style={{ color: '#666', fontSize: 13 }}>Your data is protected</div>
          </div>
        </section>

        {/* Subscribe CTA */}
        <section
          style={{ textAlign: 'center', padding: '28px 16px', border: '1px solid #eaeaea', borderRadius: 10, background: '#fafafa' }}
        >
          <h3 style={{ margin: 0, fontWeight: 500 }}>Subscribe now & get 20% off</h3>
          <p style={{ color: '#666', marginTop: 8 }}>Get exclusive deals, early access, and more.</p>
          <form onSubmit={(e)=>e.preventDefault()} style={{ display: 'inline-flex', gap: 8, marginTop: 10 }}>
            <input type="email" placeholder="Enter your email" required style={{ padding: '10px 12px', minWidth: 280, border: '1px solid #ccc', borderRadius: 6 }} />
            <button type="submit" className="login-button">Subscribe</button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Home;
