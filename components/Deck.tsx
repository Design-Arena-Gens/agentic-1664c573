"use client";

import { useMemo, useState, useEffect } from 'react';
import { slides as baseSlides } from "../data/slides";

export default function Deck() {
  const [query, setQuery] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return baseSlides;
    return baseSlides.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.bullets.some((b: string) => b.toLowerCase().includes(q))
    );
  }, [query]);

  async function handleExportPptx() {
    try {
      setIsExporting(true);
      const PptxGenJS = (await import('pptxgenjs')).default as any;
      const pptx = new PptxGenJS();
      pptx.title = 'Improving Navigation & Usability';

      baseSlides.forEach((s) => {
        const slide = pptx.addSlide();
        slide.addText(s.title, { x: 0.5, y: 0.4, fontSize: 28, bold: true });
        slide.addText(s.bullets.map((b: string) => `? ${b}`).join('\n'), {
          x: 0.7,
          y: 1.2,
          fontSize: 16,
          color: '363636',
          lineSpacing: 20,
        });
      });

      await pptx.writeFile({ fileName: 'Improving-Navigation-and-Usability.pptx' });
    } catch (e) {
      console.error(e);
      alert('Failed to generate PPTX. Please try again.');
    } finally {
      setIsExporting(false);
    }
  }

  // Improve font rendering consistency on client
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const meta = document.querySelector('meta[name="viewport"]');
      if (!meta) {
        const m = document.createElement('meta');
        m.name = 'viewport';
        m.content = 'width=device-width, initial-scale=1';
        document.head.appendChild(m);
      }
    }
  }, []);

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="title">Improving Navigation & Usability</div>
          <div className="subtitle">Curated slide deck + PPTX export</div>
          <div style={{ marginTop: 8 }}>
            <span className="tag">IA</span>
            <span className="tag">Navigation</span>
            <span className="tag">Accessibility</span>
            <span className="tag">Performance</span>
            <span className="tag">UX Heuristics</span>
          </div>
        </div>
        <div className="actions">
          <button className="button" onClick={handleExportPptx} disabled={isExporting}>
            {isExporting ? 'Generating?' : 'Download .pptx'}
          </button>
          <button className="button secondary" onClick={() => window.print()}>Print / PDF</button>
        </div>
      </div>

      <div className="hero">
        <input
          className="search"
          placeholder="Search slides (e.g., accessibility, menus, KPIs)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <hr />
        <div style={{ color: '#64748b', fontSize: 14 }}>
          {filtered.length} of {baseSlides.length} slides
        </div>
      </div>

      <div className="grid">
        {filtered.map((s, idx) => (
          <article className="card" key={idx}>
            <h3>{s.title}</h3>
            <ul>
              {s.bullets.map((b: string, i: number) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="footer">
        Use the export to share a PowerPoint, or print to PDF for a quick handout.
      </div>
    </div>
  );
}
