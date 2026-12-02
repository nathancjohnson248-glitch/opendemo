// Receipt email in the designs.here receipt style:
// amount-led dithered blue banner, then line items.

// Email clients strip data-URI backgrounds, so the dither strip is plain CSS
// dots from a repeating radial gradient with broad client support.
const DITHER =
  "radial-gradient(circle at 4px 4px, rgba(255,255,255,0.55) 1.6px, transparent 1.8px), radial-gradient(circle at 16px 12px, rgba(255,255,255,0.3) 1.6px, transparent 1.8px)";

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
      <td style="padding:10px 24px;color:${bold ? "#171717" : "#5c5c5c"};font-size:14px;${bold ? "font-weight:600;" : ""}">${label}</td>
      <td align="right" style="padding:10px 24px;color:#171717;font-size:14px;${bold ? "font-weight:600;" : ""}">${value}</td>
    </tr>`;

  return `<!doctype html>
<html><body style="margin:0;background:#f4f4f2;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:520px;margin:32px auto;padding:0 16px;">
    <div style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px rgba(23,23,23,0.08),0 1px 2px rgba(23,23,23,0.08);">
      <div style="background:linear-gradient(#1d4fd8,#2563ff);padding:34px 24px 42px;text-align:center;position:relative;">
        <div style="font-size:20px;font-weight:650;color:#fff;letter-spacing:-0.03em;">opendemo</div>
        <div style="margin-top:18px;font-size:42px;font-weight:650;color:#fff;letter-spacing:-0.02em;">${opts.amount}</div>
        <div style="margin-top:8px;font-size:13px;color:rgba(255,255,255,0.85);">Paid ${opts.date} · ${opts.plan}</div>
        <div style="height:26px;margin:14px -24px -42px;background-image:${DITHER};background-size:24px 24px,24px 24px;"></div>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="padding:18px 0 6px;border-collapse:collapse;">
        <tr><td colspan="2" style="padding:6px 24px 10px;font-size:11px;letter-spacing:0.06em;color:#8a8a8a;">RECEIPT ${opts.receiptNo}</td></tr>
        ${row("opendemo cloud, monthly", opts.amount)}
        ${row("License key", `<code style="font-size:12px;background:#f4f4f2;padding:2px 6px;border-radius:5px;">${opts.licenseKey}</code>`)}
        <tr><td colspan="2" style="padding:4px 24px;"><div style="height:1px;background:#e4e4e0;"></div></td></tr>
        ${row("Total", opts.amount, true)}
      </table>
      <div style="padding:18px 24px 24px;">
        <a href="https://opendemo.site/signin" style="display:block;text-align:center;background:#f4f4f2;color:#171717;text-decoration:none;padding:12px;border-radius:9px;font-size:14px;font-weight:500;">Activate your key</a>
      </div>
    </div>
    <p style="text-align:center;color:#8a8a8a;font-size:12px;margin-top:20px;">Questions? Reply to this email and a person will answer.</p>
  </div>
</body></html>`;
}
