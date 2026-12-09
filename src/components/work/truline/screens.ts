// Authored from the Truline hi-fi canvas (Log a trade → Trade review → Mentor).
// Static markup, rendered inert. Classes are prefixed tl-; all CSS is scoped
// under .tlp in truline-proto.css. Figures use Chivo Mono (var --font-chivo).
export const SCREENS: string[] = [
  // 1 — Log a trade: R computes as you type.
  `<div style="width:390px;height:844px;box-sizing:border-box;background:#000;display:flex;flex-direction:column">
  <div class="tl-down" style="padding:12px 16px;display:flex;flex-direction:column;gap:12px;border-bottom:1px solid #1C1D20">
    <div style="width:36px;height:5px;border-radius:999px;background:#26272B;margin:0 auto"></div>
    <div style="display:flex;align-items:center;justify-content:space-between">
      <span style="font-size:15px;color:#A98BFF">Cancel</span>
      <span style="font-size:16px;font-weight:600">Log a trade</span>
      <span style="font-size:11px;color:#A1A4AA;border:1px solid #26272B;border-radius:999px;padding:3px 9px">Sample</span>
    </div>
  </div>
  <div style="flex:1 1 auto;overflow:hidden;padding:16px 16px 0;display:flex;flex-direction:column;gap:14px">
    <div class="tl-card tl-rise tl-d1" style="padding:16px 18px;display:flex;align-items:center;justify-content:space-between">
      <span class="tl-label">R multiple</span>
      <span class="tl-mn" style="font-size:30px;font-weight:500;color:#2FD8A4;letter-spacing:-0.02em;white-space:nowrap">&#9650;&nbsp;+1.50 R</span>
    </div>
    <div class="tl-card tl-rise tl-d2" style="padding:18px;display:flex;flex-direction:column;gap:14px">
      <div><div class="tl-label" style="margin-bottom:7px">Instrument</div><div class="tl-fld" style="justify-content:space-between">MES<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="#8A8D93" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></div></div>
      <div><div class="tl-label" style="margin-bottom:7px">Direction</div><div class="tl-seg"><span class="on">&#8593; Long</span><span>&#8595; Short</span></div></div>
      <div style="display:flex;gap:10px">
        <div style="flex:1 1 0;min-width:0"><div class="tl-label" style="margin-bottom:7px">Entry</div><div class="tl-fld tl-mn" style="justify-content:flex-end">6012.25</div></div>
        <div style="flex:1 1 0;min-width:0"><div class="tl-label" style="margin-bottom:7px">Stop</div><div class="tl-fld tl-mn" style="justify-content:flex-end">6008.25</div></div>
      </div>
      <div><div class="tl-label" style="margin-bottom:7px">Exit</div><div class="tl-fld tl-mn" style="justify-content:flex-end">6018.25</div></div>
    </div>
  </div>
  <div class="tl-rise tl-d4" style="padding:12px 16px 22px;background:linear-gradient(to top,#000 72%,rgba(0,0,0,0))"><a href="#" class="tl-cta">Save trade</a></div>
</div>`,
  // 2 — Trade review: the scorecard grades it against your rules.
  `<div style="width:390px;height:844px;box-sizing:border-box;background:#000;display:flex;flex-direction:column">
  <div class="tl-down" style="padding:54px 16px 0;display:flex;align-items:center;justify-content:space-between;height:98px;box-sizing:border-box">
    <span style="display:flex;align-items:center;gap:4px;color:#A98BFF;font-size:15px"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M11 4L6 9l5 5" stroke="#A98BFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>Trades</span>
    <span style="height:36px;padding:0 14px;display:flex;align-items:center;border-radius:10px;border:1px solid #26272B;background:#0B0C0E;font-size:14px">Edit</span>
  </div>
  <div style="flex:1 1 auto;overflow:hidden;padding:4px 16px 0;display:flex;flex-direction:column;gap:14px">
    <div class="tl-rise tl-d1">
      <div style="display:flex;align-items:center;gap:10px"><h1 style="font-size:26px;font-weight:700;letter-spacing:-0.02em">Trade 46</h1><span style="font-size:11px;color:#A1A4AA;border:1px solid #26272B;border-radius:999px;padding:3px 9px">Sample</span></div>
      <div style="font-size:13px;color:#A1A4AA;margin-top:4px">MES &middot; Long &middot; Breakout retest</div>
    </div>
    <div class="tl-card tl-rise tl-d2" style="padding:18px;display:flex;align-items:center;justify-content:space-between;gap:12px">
      <div style="display:flex;flex-direction:column;gap:6px">
        <span class="tl-label">Result</span>
        <span class="tl-mn" style="font-size:32px;font-weight:500;color:#2FD8A4;letter-spacing:-0.02em;white-space:nowrap">+1.50 R</span>
        <span class="tl-mn" style="font-size:12px;color:#8A8D93">Risk 4.00 pts</span>
      </div>
      <div style="display:flex;align-items:center;gap:12px">
        <svg class="tl-ring" width="68" height="68" viewBox="0 0 68 68" role="img" aria-label="2 of 3 rules kept"><circle cx="34" cy="34" r="28" stroke="#1C1D20" stroke-width="7" fill="none"></circle><circle class="tl-arc" cx="34" cy="34" r="28" stroke="#A98BFF" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="117.3 175.9" transform="rotate(-90 34 34)"></circle><text x="34" y="39" text-anchor="middle" font-family="Chivo Mono, monospace" font-size="15" font-weight="500" fill="#F5F5F5">2/3</text></svg>
        <div><div style="font-size:14px;font-weight:600">Rules kept</div><div style="font-size:12px;color:#8A8D93;margin-top:2px">1 N/A, not counted</div></div>
      </div>
    </div>
    <div class="tl-card tl-rise tl-d3" style="padding:18px">
      <div style="font-size:16px;font-weight:600;margin-bottom:12px">Scorecard</div>
      <div class="tl-label" style="margin-bottom:10px">Entry</div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><span class="tl-grade" style="flex:0 0 24px;width:24px;height:24px;border-radius:999px;background:#6E4BF0;display:flex;align-items:center;justify-content:center"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6l2.5 2.5L9.5 3.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1 1 auto;font-size:15px">Bias agrees with the higher timeframe?</span><span style="font-size:13px;color:#A98BFF">Kept</span></div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><span class="tl-grade" style="flex:0 0 24px;width:24px;height:24px;border-radius:7px;background:#FF6B6B;display:flex;align-items:center;justify-content:center"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" stroke="#1A0606" stroke-width="1.8" stroke-linecap="round"></path></svg></span><span style="flex:1 1 auto;font-size:15px">Waited for a confirmation candle?</span><span style="font-size:13px;color:#FF8A80">Broken</span></div>
      <div class="tl-label" style="margin-bottom:10px">Risk</div>
      <div style="display:flex;align-items:center;gap:12px"><span class="tl-grade" style="flex:0 0 24px;width:24px;height:24px;border-radius:999px;background:#6E4BF0;display:flex;align-items:center;justify-content:center"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6l2.5 2.5L9.5 3.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1 1 auto;font-size:15px">Risk within my max per trade?</span><span style="font-size:13px;color:#A98BFF">Kept</span></div>
    </div>
  </div>
  <div class="tl-rise tl-d5" style="padding:12px 16px 22px;background:linear-gradient(to top,#000 72%,rgba(0,0,0,0))"><a href="#" class="tl-cta">See it in Mentor<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></a></div>
</div>`,
  // 3 — Mentor: counts and asks; it waits for a real sample before it speaks.
  `<div style="width:390px;height:844px;box-sizing:border-box;background:#000;display:flex;flex-direction:column">
  <div style="padding:54px 16px 0;display:flex;flex-direction:column;gap:16px;flex:1 1 auto;overflow:hidden">
    <div class="tl-rise tl-d1">
      <h1 style="font-size:28px;font-weight:700;letter-spacing:-0.02em">Mentor</h1>
      <p style="font-size:15px;color:#A1A4AA;line-height:22px;margin-top:6px">Observations from your own trades. It counts and asks; it never tells you what to trade.</p>
    </div>
    <div class="tl-rise tl-d2" style="display:flex;gap:12px">
      <div class="tl-card" style="flex:1 1 0;padding:16px"><div class="tl-label">Trades</div><div class="tl-mn" style="font-size:30px;font-weight:500;margin:6px 0 10px">46</div><span class="tl-tent"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="none" stroke="#F2B544" stroke-width="1.4"></circle><path d="M6 1a5 5 0 0 1 0 10z" fill="#F2B544"></path></svg>Tentative</span></div>
      <div class="tl-card" style="flex:1 1 0;padding:16px"><div class="tl-label">Average R</div><div class="tl-mn" style="font-size:30px;font-weight:500;color:#2FD8A4;margin:6px 0 10px;white-space:nowrap">+0.18 R</div><span class="tl-tent"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="none" stroke="#F2B544" stroke-width="1.4"></circle><path d="M6 1a5 5 0 0 1 0 10z" fill="#F2B544"></path></svg>Tentative</span></div>
    </div>
    <div class="tl-card tl-rise tl-d3" style="padding:18px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><span style="width:32px;height:32px;border-radius:8px;background:rgba(169,139,255,.12);display:flex;align-items:center;justify-content:center"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5l5.6 3.25v6.5L8 14.5l-5.6-3.25v-6.5z" stroke="#A98BFF" stroke-width="1.3"></path></svg></span><span class="tl-label" style="color:#A98BFF">Question for you</span></div>
      <p style="font-size:16px;line-height:23px">When you skip the confirmation candle, your average drops to <span class="tl-mn" style="color:#FF8A80">&minus;0.4R</span>. What usually happens right before?</p>
      <p style="font-size:12px;color:#8A8D93;line-height:16px;margin-top:14px;padding-top:14px;border-top:1px solid #1C1D20">Shows what happened together, not what caused it.</p>
    </div>
  </div>
  <div class="tl-rise tl-d4" style="padding:12px 16px 22px;background:linear-gradient(to top,#000 72%,rgba(0,0,0,0))"><a href="#" class="tl-cta"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="#fff" stroke-width="1.8" stroke-linecap="round"></path></svg>Log another trade</a></div>
</div>`,
];
