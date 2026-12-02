import React from 'react';
import competitionsData, { summary } from './Components/Achivements/achivements';

const Corners = () => (
  <>
    <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#00b3ff]" />
    <span className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#00b3ff]" />
    <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#00b3ff]" />
    <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#00b3ff]" />
  </>
);

const FlagIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#00b3ff" strokeWidth="1.5">
    <path d="M5 21V4" />
    <path d="M5 4h11l-2 4 2 4H5" />
  </svg>
);

const Chip = ({ children }) => (
  <span className="px-3 py-1 text-xs rounded-full border border-[#00b3ff]/60 text-[#00b3ff]">
    {children}
  </span>
);

const Achievements = () => {
  return (
    <section id="timeline" className="relative w-full py-20 px-6 flex flex-col items-center bg-transparent">
      <p className="text-xs tracking-[0.4em] text-[#00b3ff] mb-3">SCOREBOARD</p>
      <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-3 font-badscript">
        Achievements
      </h1>
      <p className="text-gray-400 text-sm text-center max-w-xl mb-12">
        Hackathons and security competitions where I tested my skills against other teams.
      </p>

      {/* Summary strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-5xl mb-12">
        {summary.map((s, i) => (
          <div key={i} className="relative border border-[#00b3ff]/25 bg-[#0a0f14]/80 px-4 py-4 text-center">
            <p className="text-3xl font-bold text-[#00b3ff] drop-shadow-[0_0_8px_rgba(0,179,255,0.6)]">{s.value}</p>
            <p className="text-[11px] uppercase tracking-wider text-gray-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Competition panels */}
      <div className="w-full max-w-5xl space-y-5">
        {competitionsData.map((c, index) => (
          <div
            key={index}
            className="group relative flex flex-col md:flex-row border border-[#00b3ff]/30 bg-[#0a0f14]/85 backdrop-blur hover:border-[#00b3ff] hover:shadow-[0_0_25px_rgba(0,179,255,0.25)] transition"
          >
            <Corners />

            {/* Rank badge */}
            <div className="md:w-52 shrink-0 flex flex-col items-center justify-center gap-1 px-6 py-6 border-b md:border-b-0 md:border-r border-[#00b3ff]/20 bg-black/40">
              {c.rank ? (
                <>
                  <p className="text-xs tracking-[0.3em] text-gray-400">{c.rankLabel.toUpperCase()} RANK</p>
                  <p className="text-5xl font-bold text-[#00b3ff] drop-shadow-[0_0_12px_rgba(0,179,255,0.7)]">
                    {c.rank}
                  </p>
                  <p className="text-[11px] text-gray-400 text-center">{c.context}</p>
                  {c.secondaryRank && (
                    <p className="mt-2 text-xs text-[#00b3ff] border border-[#00b3ff]/40 rounded px-2 py-0.5">
                      {c.secondaryRank.value} {c.secondaryRank.label}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <FlagIcon />
                  <p className="text-xs tracking-[0.3em] text-[#00b3ff] mt-2">PARTICIPANT</p>
                </>
              )}
            </div>

            {/* Details */}
            <div className="flex-1 p-5 md:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl md:text-2xl font-bold text-white">{c.title}</h2>
                <span className="font-mono text-xs text-gray-500">{c.year}</span>
              </div>
              <p className="text-sm text-[#00b3ff]/80 mt-1">{c.organizer}</p>

              <p className="text-gray-300 text-sm leading-relaxed mt-3">{c.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {c.format && <Chip>{c.format}</Chip>}
                {c.team && <Chip>Team {c.team}</Chip>}
              </div>
            </div>

            {c.image && (
              <img
                src={c.image}
                alt={c.title}
                className="md:w-48 h-40 md:h-auto object-cover border-t md:border-t-0 md:border-l border-[#00b3ff]/20"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;