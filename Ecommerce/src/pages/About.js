import React from 'react';

const About = () => {
  return (
    <main style={{ padding: '30px 20px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* About Us */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontWeight: 500, letterSpacing: 1 }}>ABOUT US</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 28, alignItems: 'start', marginTop: 16 }}>
            <div>
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop"
                alt="About"
                style={{ width: '100%', borderRadius: 8, objectFit: 'cover' }}
              />
            </div>
            <div>
              <p style={{ color: '#444', lineHeight: 1.7 }}>
                Forever was born out of a passion for innovation and a desire to reimagine the way
                people discover style. Our journey began with a simple idea: bring high-quality
                collections at compelling prices, made with care to last, and designed to elevate
                the comfort of every moment.
              </p>
              <p style={{ color: '#444', lineHeight: 1.7 }}>
                Since those beginnings, we have tirelessly crafted a diverse selection of high-
                quality essentials—from timeless basics to the on-trend pieces that define your
                wardrobe for seasons to come.
              </p>
              <h3 style={{ marginTop: 24, fontWeight: 500 }}>Our Mission</h3>
              <p style={{ color: '#444', lineHeight: 1.7 }}>
                Our mission is to empower customers with choice, convenience, and confidence. We’re
                dedicated to delivering a seamless shopping experience that blends inspiration,
                warm service, and clarity.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section style={{ marginBottom: 48 }}>
          <h3 style={{ fontWeight: 500, letterSpacing: 1 }}>WHY CHOOSE US</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 16,
              marginTop: 16,
            }}
          >
            <div style={{ border: '1px solid #eaeaea', borderRadius: 8, padding: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>QUALITY ASSURANCE</div>
              <p style={{ color: '#555', lineHeight: 1.7, margin: 0 }}>
                We meticulously select and test each product to ensure it meets our strongest
                quality standards.
              </p>
            </div>
            <div style={{ border: '1px solid #eaeaea', borderRadius: 8, padding: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>CONVENIENCE</div>
              <p style={{ color: '#555', lineHeight: 1.7, margin: 0 }}>
                With our user-friendly interface and hassle-free checkout process, shopping has
                never been easier.
              </p>
            </div>
            <div style={{ border: '1px solid #eaeaea', borderRadius: 8, padding: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>EXCEPTIONAL SERVICE</div>
              <p style={{ color: '#555', lineHeight: 1.7, margin: 0 }}>
                Our dedicated professionals are here to help. Your satisfaction is our top priority.
              </p>
            </div>
          </div>
        </section>

        {/* Subscribe CTA */}
        <section
          style={{
            textAlign: 'center',
            padding: '36px 16px',
            border: '1px solid #eaeaea',
            borderRadius: 10,
            background: '#fafafa',
          }}
        >
          <h3 style={{ margin: 0, fontWeight: 500 }}>Subscribe now & get 20% off</h3>
          <p style={{ color: '#666', marginTop: 8 }}>Get exclusive deals, early access, and more.</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: 'inline-flex', gap: 8, marginTop: 10 }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
              style={{ padding: '10px 12px', minWidth: 280, border: '1px solid #ccc', borderRadius: 6 }}
            />
            <button type="submit" className="login-button">Subscribe</button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default About;
