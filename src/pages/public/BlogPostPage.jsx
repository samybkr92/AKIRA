import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { ArrowLeft, Clock, Calendar, Download, ArrowUpRight } from 'lucide-react';
import { AkiraMark } from '../../components/common/AkiraLogo';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find(p => p.slug === slug) || BLOG_POSTS[0];

  const handleDownloadSitemap = () => {
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://akira.dz/</loc><priority>1.0</priority></url>
  <url><loc>https://akira.dz/features</loc><priority>0.9</priority></url>
  <url><loc>https://akira.dz/pricing</loc><priority>0.9</priority></url>
  <url><loc>https://akira.dz/about</loc><priority>0.8</priority></url>
  <url><loc>https://akira.dz/blog</loc><priority>0.8</priority></url>
  <url><loc>https://akira.dz/blog/${post.slug}</loc><priority>0.7</priority></url>
</urlset>`;
    const blob = new Blob([sitemapContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sitemap-${post.slug}.xml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-shell">
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        {/* Navigation & Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
          <Link
            to="/blog"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#fbf7f0' }}
          >
            <ArrowLeft size={16} /> Back to all guides
          </Link>

          <button
            onClick={handleDownloadSitemap}
            style={{
              background: '#140f0b',
              border: '1px solid rgba(230, 185, 141, 0.2)',
              borderRadius: 999,
              padding: '6px 14px',
              fontSize: 11,
              fontWeight: 700,
              color: '#ded2be',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            <Download size={13} /> XML Sitemap
          </button>
        </div>

        {/* Article Header */}
        <header style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#a69580', marginBottom: 16 }}>
            <span style={{ background: 'var(--brown)', color: '#fff', padding: '4px 10px', borderRadius: 999 }}>
              {post.category}
            </span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(36px, 4.5vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.04em', margin: '0 0 16px', color: '#fbf7f0' }}>
            {post.title}
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.5, color: '#ded2be', margin: 0 }}>
            {post.excerpt}
          </p>
        </header>

        {/* Article Body */}
        <article className="legal-shell" style={{ padding: '42px 48px', marginBottom: 60 }}>
          <div className="legal-doc-content">
            <h2>The Economic Reality of Cash on Delivery</h2>
            <p>
              In Algeria, over 90% of e-commerce transactions rely on Cash on Delivery (COD). While this payment model removes friction for cautious buyers, it introduces severe operational vulnerabilities for merchants:
            </p>
            <ul>
              <li><strong>Ghost and invalid phone numbers:</strong> Up to 18% of orders are submitted with fabricated or unreachable phone numbers.</li>
              <li><strong>Refused parcels upon arrival:</strong> Without a proactive WhatsApp confirmation step, buyers frequently change their mind or fail to answer delivery drivers.</li>
              <li><strong>Return shipping fees:</strong> Algerian carriers charge return fees between 600 DZD and 1,200 DZD per failed parcel, quietly turning marketing campaigns net-negative.</li>
            </ul>

            <h2>3 Tactical Steps to Protect Your Margins</h2>
            <p>
              Leading Algerian brands apply three foundational principles before dispatching any parcel to Yalidine or ZR Express:
            </p>
            <ul>
              <li><strong>Automate order intent verification:</strong> Send an immediate WhatsApp confirmation template with 1-click confirmation buttons within 10 minutes of checkout.</li>
              <li><strong>Incentivize Stop-Desk pickups:</strong> Retrait en agence consistently yields higher completion rates (&gt;92%) and costs 200–400 DZD less than home delivery.</li>
              <li><strong>Hold returned items in quarantine:</strong> Never return unverified returns directly to sellable stock. Maintain an inspection protocol to separate intact goods from damaged packaging.</li>
            </ul>

            <h2>Conclusion</h2>
            <p>
              Commerce momentum in Algeria comes from eliminating invisible losses. By turning order verification and carrier routing into an automated system, you protect your cash flow and scale with confidence.
            </p>
          </div>
        </article>

        {/* Author / CTA Banner */}
        <section className="location-banner">
          <div>
            <span className="section-kicker" style={{ color: 'var(--brown)' }}>Written by Akira Research</span>
            <h2>Ready to put these insights into practice?</h2>
            <p>
              Test your orders against Akira’s risk engine and connect your Yalidine or ZR Express account in minutes.
            </p>
          </div>
          <Link to="/register" className="brown-button" style={{ flexShrink: 0 }}>
            Start your trial <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    </div>
  );
}
