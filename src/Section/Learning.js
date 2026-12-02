import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { certificates } from './Components/LearningSection/LearningData';

const Corners = () => (
  <>
    <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#00b3ff]" />
    <span className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#00b3ff]" />
    <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#00b3ff]" />
    <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#00b3ff]" />
  </>
);

const Lightbox = ({ cert, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-3 -right-3 z-10 rounded-full bg-black border border-[#00b3ff] p-2 text-[#00b3ff] hover:bg-[#00b3ff] hover:text-black transition"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full max-h-[85vh] object-contain rounded-lg border border-[#00b3ff]/50 bg-black"
        />
      </div>
    </div>,
    document.body
  );
};

const Learning = () => {
  const categories = ['All', ...new Set(certificates.map((c) => c.category))];
  const [filter, setFilter] = useState('All');
  const [viewing, setViewing] = useState(null);

  const visible = filter === 'All' ? certificates : certificates.filter((c) => c.category === filter);

  return (
    <section id="learning" className="relative w-full py-20 px-6 flex flex-col items-center bg-transparent">
      <h1 className="text-5xl font-bold text-center text-white mb-3 font-badscript">Self Learning</h1>
      <p className="text-gray-400 text-sm mb-14 text-center max-w-xl">
        Hands-on labs and structured courses I completed on my own to build practical security skills.
      </p>

      {/* Certificates */}
      <div className="w-full max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold text-white">Certificates</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-1.5 text-xs rounded-full border transition ${
                  filter === c
                    ? 'bg-[#00b3ff] text-black border-[#00b3ff]'
                    : 'border-[#00b3ff]/50 text-[#00b3ff] hover:bg-[#00b3ff]/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((cert, i) => (
            <div
              key={`${cert.title}-${i}`}
              className="relative flex flex-col border border-[#00b3ff]/30 bg-[#0a0f14]/80 backdrop-blur hover:border-[#00b3ff] hover:shadow-[0_0_22px_rgba(0,179,255,0.3)] transition"
            >
              <Corners />

              {/* Preview */}
              <div
                className={`aspect-[4/3] bg-black/60 flex items-center justify-center overflow-hidden ${
                  cert.image ? 'cursor-zoom-in' : ''
                }`}
                onClick={() => cert.image && setViewing(cert)}
              >
                {cert.image ? (
                  <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-5xl font-bold text-[#00b3ff]/40">{cert.issuer[0]}</span>
                )}
              </div>

              <div className="p-4 flex flex-col flex-1">
                <p className="text-[10px] tracking-[0.25em] text-[#00b3ff]">{cert.issuer.toUpperCase()}</p>
                <h3 className="text-white font-semibold mt-1 leading-snug">{cert.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{cert.date}</p>

                {cert.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {cert.skills.map((s, j) => (
                      <span key={j} className="px-2 py-0.5 text-[10px] rounded-full border border-[#00b3ff]/50 text-[#00b3ff]">
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-xs text-[#00b3ff] hover:underline"
                  >
                    Verify credential ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {viewing && <Lightbox cert={viewing} onClose={() => setViewing(null)} />}
    </section>
  );
};

export default Learning;