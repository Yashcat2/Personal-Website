import React from 'react';
import internships from './Components/InternshipSection/InternshipData';

const Internship = () => {
  return (
    <section
      id="internship"
      className="relative w-full py-20 px-6 flex flex-col items-center bg-transparent"
    >
      <h1 className="text-5xl font-bold text-center text-white mb-14 font-badscript">
        Internship
      </h1>

      <div className="relative w-full max-w-4xl">
        {/* Timeline line */}
        <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#00b3ff] via-[#00b3ff]/40 to-transparent" />

        {internships.map((item, index) => {
          const ongoing = item.status === 'ONGOING';
          return (
            <div key={index} className="relative pl-10 md:pl-14 mb-12 last:mb-0">
              {/* Timeline node */}
              <span className="absolute left-1.5 top-6 h-3 w-3 rounded-full bg-[#00b3ff] shadow-[0_0_12px_#00b3ff]" />

              {/* Terminal window */}
              <div className="rounded-xl border border-[#00b3ff]/40 bg-[#0a0f14]/85 backdrop-blur font-mono shadow-[0_0_25px_rgba(0,179,255,0.15)] overflow-hidden">
                {/* Title bar */}
                <div className="flex items-center gap-2 px-4 py-2 border-b border-[#00b3ff]/20 bg-black/40">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80" />
                  <span className="ml-3 text-xs text-white/50 truncate">
                    ~/internship/{item.company.toLowerCase().replace(/\s+/g, '-')}.log
                  </span>
                  <span
                    className={`ml-auto shrink-0 rounded px-2 py-0.5 text-[10px] font-bold tracking-wider border ${
                      ongoing
                        ? 'border-green-400 text-green-400'
                        : 'border-[#00b3ff] text-[#00b3ff]'
                    }`}
                  >
                    {ongoing ? '● ONGOING' : '✓ COMPLETED'}
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 md:p-6 text-sm space-y-4">
                  <div>
                    <p className="text-[#00b3ff]">$ whoami</p>
                    <h2 className="text-xl md:text-2xl font-bold text-white mt-1">{item.role}</h2>
                    <p className="text-white/70">@ {item.company}</p>
                  </div>

                  <div className="grid grid-cols-[auto,1fr] gap-x-4 gap-y-1 text-white/70">
                    <span className="text-[#00b3ff]">period</span>
                    <span>{item.period}</span>
                    <span className="text-[#00b3ff]">location</span>
                    <span>{item.location}</span>
                  </div>

                  <div>
                    <p className="text-[#00b3ff]">$ cat summary.txt</p>
                    <p className="text-gray-300 mt-1 leading-relaxed">{item.summary}</p>
                  </div>

                  {item.responsibilities?.length > 0 && (
                    <div>
                      <p className="text-[#00b3ff]">$ ls responsibilities/</p>
                      <ul className="mt-1 space-y-1 text-gray-300">
                        {item.responsibilities.map((r, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-[#00b3ff] select-none">&gt;</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.achievements?.length > 0 && (
                    <div>
                      <p className="text-[#00b3ff]">$ grep -i "impact" results.log</p>
                      <ul className="mt-1 space-y-1 text-gray-300">
                        {item.achievements.map((a, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-green-400 select-none">+</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.techUsed?.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.techUsed.map((t, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs rounded-full border border-[#00b3ff] text-[#00b3ff]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.link?.url && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-lg border border-[#00b3ff] text-[#00b3ff] px-4 py-2 text-xs font-medium hover:bg-[#00b3ff] hover:text-black transition"
                    >
                      {item.link.label} ↗
                    </a>
                  )}

                  <p className="text-[#00b3ff]">
                    $ <span className="inline-block w-2 h-4 bg-[#00b3ff] align-middle animate-pulse" />
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Internship;