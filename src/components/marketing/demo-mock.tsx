export function DemoMock() {
  return (
    <div className="float-slow relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d14] shadow-[0_30px_80px_-20px_rgba(99,102,241,0.35)]">
      {/* browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <div className="ml-3 flex-1 rounded-md bg-white/5 px-3 py-1 text-xs text-white/40">
          app.yoursaas.com/dashboard
        </div>
      </div>

      {/* fake app UI */}
      <div className="relative grid grid-cols-[180px_1fr] gap-0">
        <div className="border-r border-white/10 p-3">
          <div className="mb-3 h-6 w-24 rounded bg-white/10" />
          {["Overview", "Analytics", "Customers", "Reports"].map((x, i) => (
            <div
              key={x}
              className={`mb-1.5 rounded-md px-2.5 py-1.5 text-xs ${
                i === 1 ? "bg-indigo-500/25 text-indigo-200" : "text-white/35"
              }`}
            >
              {x}
            </div>
          ))}
        </div>
        <div className="relative p-5">
          <div className="mb-3 h-5 w-40 rounded bg-white/10" />
          <div className="mb-4 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-white/10 bg-white/5 p-3">
                <div className="mb-2 h-2.5 w-12 rounded bg-white/15" />
                <div className="h-4 w-16 rounded bg-indigo-400/40" />
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="flex h-24 items-end gap-2">
              {[35, 55, 42, 70, 62, 88, 74, 95, 60, 80].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/50 to-purple-400/60"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* pulsing hotspots */}
          <button className="hotspot absolute left-[38%] top-[42%] h-4 w-4 rounded-full bg-indigo-400" aria-label="hotspot" />
          <button className="hotspot absolute right-[12%] top-[24%] h-4 w-4 rounded-full bg-indigo-400 [animation-delay:0.8s]" aria-label="hotspot" />

          {/* guided cursor */}
          <div className="demo-cursor pointer-events-none absolute z-10">
            <svg width="22" height="22" viewBox="0 0 24 24" className="fill-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
              <path d="M5 3l14 9-6.5 1.2L9 19z" />
            </svg>
          </div>
        </div>
      </div>

      {/* chapter bar */}
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-xs text-white/50">
        <span>Step 2 of 6 · See analytics</span>
        <span className="rounded-full bg-indigo-500/90 px-3 py-1 font-medium text-white">Next →</span>
      </div>
    </div>
  );
}
