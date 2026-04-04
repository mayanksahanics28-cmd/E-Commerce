import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div style={{ gridColumn: 'span 1' }}>
          <h2 className="font-serif" style={{ fontSize: '24px', marginBottom: '24px' }}>ShopSphere</h2>
          <p style={{ fontSize: '13px', opacity: 0.6, maxWidth: '280px' }}>
            Elevating the everyday through a curated lens of minimalist design and high-end craftsmanship.
          </p>
        </div>
        
        <div>
          <h3 style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px' }}>Contact</h3>
          <ul style={{ listStyle: 'none', fontSize: '13px', opacity: 0.6, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li>email@example.com</li>
            <li>+1 234 567 890</li>
          </ul>
        </div>

        <div>
          <h3 style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px' }}>Journal</h3>
          <ul style={{ listStyle: 'none', fontSize: '13px', opacity: 0.6, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#about">Story</a></li>
            <li><a href="#ethics">Ethics</a></li>
          </ul>
        </div>
      </div>
      
      <div style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.4 }}>
        <p>&copy; 2026 ShopSphere Collection</p>
        <div style={{ display: 'flex', gap: '30px' }}>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Legal</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
