// Receipt email in the designs.here receipt style:
// amount-led blue banner whose bottom edge dissolves in halftone dots,
// then line items on a white sheet.

// The dissolve: rows of dots that thin out as they leave the banner.
// Pure CSS radial gradients so it survives Gmail (no data URIs).
function ditherRows(): string {
  const rows: string[] = [];
  const dotsPerRow = [34, 30, 26, 20, 14, 8, 4, 2];
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  dotsPerRow.forEach((count, rowIdx) => {
    const y = 6 + rowIdx * 7;
    for (let i = 0; i < count; i++) {
      const x = Math.round(rand() * 96) + 2;
      const r = rowIdx < 3 ? 1.7 : 1.3;
      rows.push(
        `radial-gradient(circle at ${x}% ${y}px, rgba(255,255,255,${Math.max(0.25, 0.85 - rowIdx * 0.09)}) ${r}px, transparent ${r + 0.3}px)`
      );
    }
  });
  return rows.join(",");
}
const DITHER = ditherRows();

export function receiptEmail(opts: {
  customerEmail: string;
  amount: string;
  plan: string;
  licenseKey: string;
  date: string;
  receiptNo: string;
}) {
  const row = (label: string, value: string, bold = false) => `
    <tr>
      <td style="padding:11px 26px;color:${bold ? "#171717" : "#5c5c5c"};font-size:14px;${bold ? "font-weight:600;" : ""}">${label}</td>
      <td align="right" style="padding:11px 26px;color:#171717;font-size:14px;${bold ? "font-weight:600;" : ""}white-space:nowrap;">${value}</td>
    </tr>`;

  return `<!doctype html>
<html><head><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;background:#f4f4f2;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;" bgcolor="#f4f4f2">
  <div style="max-width:480px;margin:40px auto;padding:0 16px;">
    <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 0 0 1px rgba(23,23,23,0.06),0 2px 6px rgba(23,23,23,0.06);">
    <tr><td>
      <div style="background:linear-gradient(180deg,#2f66f0,#2563ff);padding:30px 24px 0;text-align:center;">
        <div style="font-size:19px;font-weight:650;color:#ffffff;letter-spacing:-0.02em;">opendemo</div>
        <div style="margin-top:20px;font-size:46px;font-weight:650;color:#ffffff;letter-spacing:-0.025em;line-height:1;">${opts.amount}</div>
        <div style="margin-top:10px;font-size:13px;color:rgba(255,255,255,0.82);">Paid ${opts.date} &middot; ${opts.plan}</div>
        <div style="height:64px;margin:8px -24px 0;background-image:${DITHER};background-repeat:no-repeat;"></div>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="padding:16px 0 4px;border-collapse:collapse;">
        <tr><td colspan="2" style="padding:8px 26px 12px;font-size:11px;letter-spacing:0.07em;color:#8a8a8a;">RECEIPT ${opts.receiptNo}</td></tr>
        ${row("opendemo cloud, monthly", opts.amount)}
        ${row("License key", `<span style="font-size:12px;background:#f4f4f2;padding:3px 7px;border-radius:5px;font-family:ui-monospace,Menlo,monospace;">${opts.licenseKey}</span>`)}
        <tr><td colspan="2" style="padding:6px 26px;"><div style="height:1px;background:#e8e8e4;"></div></td></tr>
        ${row("Total", opts.amount, true)}
      </table>
      <div style="padding:16px 26px 26px;">
        <a href="https://opendemo.site/signin" style="display:block;text-align:center;background:#f4f4f2;color:#171717;text-decoration:none;padding:13px;border-radius:9px;font-size:14px;font-weight:500;">Activate your key</a>
      </div>
    </td></tr>
    </table>
    <p style="text-align:center;color:#8a8a8a;font-size:12px;margin-top:22px;">Questions? Reply to this email and a person will answer.</p>
  </div>
</body></html>`;
}
