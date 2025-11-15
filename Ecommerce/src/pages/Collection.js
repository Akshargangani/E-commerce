import React, { useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';

const seed = [
  { id: '1', name: 'Men Round Neck Pure Cotton T-shirt', price: 149, gender: 'men', category: 'tshirts', sizes: ['S','M','L','XL'], image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop' },
  { id: '2', name: 'Classic Black Tee', price: 129, gender: 'men', category: 'tshirts', sizes: ['M','L','XL'], image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop' },
  { id: '3', name: 'Casual Green Tee', price: 139, gender: 'men', category: 'tshirts', sizes: ['S','M'], image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop' },
  { id: '4', name: 'Women Pink Hoodie', price: 499, gender: 'women', category: 'hoodies', sizes: ['S','M','L'], image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop' },
  { id: '5', name: 'Women Beige Shirt', price: 349, gender: 'women', category: 'shirts', sizes: ['M','L'], image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop' },
  { id: '6', name: 'Kids Yellow Sweatshirt', price: 299, gender: 'kids', category: 'sweatshirts', sizes: ['S','M'], image: 'https://images.unsplash.com/photo-1495326965825-41f4bfbb1d51?q=80&w=1200&auto=format&fit=crop' },
  { id: '7', name: 'Kids Blue Tee', price: 199, gender: 'kids', category: 'tshirts', sizes: ['S','M','L'], image: 'https://images.unsplash.com/photo-1516570161787-2fd917215a3d?q=80&w=1200&auto=format&fit=crop' },
  { id: '8', name: 'Kids Green Joggers', price: 279, gender: 'kids', category: 'pants', sizes: ['S','M','L'], image: 'https://images.unsplash.com/photo-1600697395544-c4c7b1db062a?q=80&w=1200&auto=format&fit=crop' },
  { id: '9', name: 'Kids Pink Hoodie', price: 329, gender: 'kids', category: 'hoodies', sizes: ['S','M'], image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop' },
];

const Collection = () => {
  const history = useHistory();
  const products = useMemo(() => seed, []);
  const [gender, setGender] = useState('all');
  const [cats, setCats] = useState({ tshirts: true, shirts: true, hoodies: true, sweatshirts: true, pants: true });
  const [size, setSize] = useState('');
  const [price, setPrice] = useState([0, 800]);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (gender !== 'all' && p.gender !== gender) return false;
      if (!cats[p.category]) return false;
      if (size && !p.sizes.includes(size)) return false;
      if (p.price < price[0] || p.price > price[1]) return false;
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [products, gender, cats, size, price, query]);

  const toggleCat = (key) => setCats(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <main style={{ padding: '24px 16px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontWeight: 500, marginBottom: 12 }}>ALL COLLECTIONS</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20 }}>
          {/* Sidebar */}
          <aside style={{ border: '1px solid #eee', borderRadius: 8, padding: 14, height: 'fit-content', position: 'sticky', top: 12 }}>
            <div style={{ marginBottom: 14 }}>
              <input
                type="text"
                placeholder="Search"
                value={query}
                onChange={(e)=>setQuery(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', border: '1px solid #ddd', borderRadius: 6 }}
              />
            </div>
            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 10, marginTop: 10 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Gender</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['all','men','women','kids'].map(g => (
                  <button key={g} className="icon-btn" onClick={()=>setGender(g)} style={{ padding: '6px 10px', border: gender===g ? '2px solid #111' : '1px solid #ddd', borderRadius: 20, background: '#fff' }}>{g}</button>
                ))}
              </div>
            </div>
            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 10, marginTop: 10 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Category</div>
              {Object.keys(cats).map(k => (
                <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <input type="checkbox" checked={cats[k]} onChange={()=>toggleCat(k)} />
                  <span style={{ textTransform: 'capitalize' }}>{k}</span>
                </label>
              ))}
            </div>
            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 10, marginTop: 10 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Size</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['S','M','L','XL','XXL'].map(s => (
                  <button key={s} className="icon-btn" onClick={()=> setSize(prev => prev===s ? '' : s)} style={{ padding: '6px 10px', border: size===s ? '2px solid #111' : '1px solid #ddd', borderRadius: 6, background: '#fff' }}>{s}</button>
                ))}
              </div>
            </div>
            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 10, marginTop: 10 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Price</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input type="number" min={0} value={price[0]} onChange={(e)=>setPrice([Number(e.target.value)||0, price[1]])} style={{ width: 90, padding: '6px 8px', border: '1px solid #ddd', borderRadius: 6 }} />
                <span style={{ color: '#999' }}>to</span>
                <input type="number" min={0} value={price[1]} onChange={(e)=>setPrice([price[0], Number(e.target.value)||0])} style={{ width: 90, padding: '6px 8px', border: '1px solid #ddd', borderRadius: 6 }} />
              </div>
            </div>
          </aside>

          {/* Grid */}
          <section>
            <div style={{ fontSize: 14, color: '#666', marginBottom: 12 }}>{filtered.length} products</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 12 }}>
              {filtered.map((p) => (
                <article key={p.id} style={{ border: '1px solid #eee', borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                  <div style={{ padding: 10 }}>
                    <div style={{ fontSize: 14, color: '#111', lineHeight: 1.3, height: 36, overflow: 'hidden' }}>{p.name}</div>
                    <div style={{ color: '#666', fontSize: 13, marginTop: 6 }}>₹{p.price}</div>
                    <button className="login-button" style={{ width: '100%', marginTop: 8 }} onClick={() => history.push(`/product/${p.id}`)}>View</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Collection;
