import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const ProjectModal = ({ project, onClose }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const images = [project.imageSrc, ...(project.gallery || [])].filter(Boolean);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0a0f14] text-white border border-[#00b3ff]/40 shadow-[0_0_30px_rgba(0,179,255,0.25)]"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 rounded-full bg-black/60 p-2 hover:bg-[#00b3ff] hover:text-black transition"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <img
          src={images[active]}
          alt={`${project.title} screenshot ${active + 1}`}
          className="w-full max-h-80 object-contain bg-black rounded-t-2xl"
        />

        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto p-3 bg-black/40">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => setActive(i)}
                className={`h-16 w-24 flex-none cursor-pointer rounded-md object-cover border-2 ${
                  i === active ? 'border-[#00b3ff]' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        )}

        <div className="p-6 space-y-5">
          <div>
            <h3 className="text-2xl font-bold text-[#00b3ff]">{project.title}</h3>
            {project.date && <p className="text-sm text-white/60 mt-1">{project.date}</p>}
          </div>

          <p className="text-white/85 leading-relaxed">
            {project.longDescription || project.description}
          </p>

          {project.role && (
            <div>
              <h4 className="font-semibold mb-1 text-[#00b3ff]">My contribution</h4>
              <p className="text-white/80">{project.role}</p>
            </div>
          )}

          {project.features?.length > 0 && (
            <div>
              <h4 className="font-semibold mb-2 text-[#00b3ff]">Highlights</h4>
              <ul className="list-disc pl-5 space-y-1 text-white/80">
                {project.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-semibold mb-2 text-[#00b3ff]">Tech used</h4>
            <div className="flex flex-wrap gap-2">
              {project.techUsed.map((t, i) => (
                <span key={i} className="rounded-full border border-[#00b3ff] text-[#00b3ff] px-3 py-1 text-xs">
                  {t.trim()}
                </span>
              ))}
            </div>
          </div>

          {project.links?.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.links.map((l, i) => (
                <a
                  key={i}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#00b3ff] text-[#00b3ff] px-4 py-2 text-sm font-medium hover:bg-[#00b3ff] hover:text-black transition"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProjectModal;