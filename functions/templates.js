// ─── Love Ledger — Production Email Templates ───

function renderVars(html, vars) {
  return Object.entries(vars).reduce(
    (h, [k, v]) => h.replaceAll(`{{${k}}}`, v || ""),
    html
  );
}

// ─── Reusable Components ───

const SCOREBOARD = `<!--[if mso]><table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr><td align="center"><![endif]-->
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px auto;border-collapse:separate;">
  <tr>
    <td style="width:130px;border-radius:12px;overflow:hidden;border:1px solid {{recipientColor}}22;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
        <tr><td style="background:{{recipientColor}};padding:10px 0;text-align:center;color:#ffffff;font-family:Georgia,serif;font-size:13px;font-weight:700;">{{recipientName}}</td></tr>
        <tr><td style="background:#ffffff;padding:18px 0;text-align:center;font-family:Georgia,serif;font-size:34px;font-weight:900;color:{{recipientColor}};">{{recipientScore}}</td></tr>
      </table>
    </td>
    <td style="padding:0 14px;font-family:Georgia,serif;font-size:16px;font-weight:900;color:#aaaaaa;vertical-align:middle;">vs.</td>
    <td style="width:130px;border-radius:12px;overflow:hidden;border:1px solid {{partnerColor}}22;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
        <tr><td style="background:{{partnerColor}};padding:10px 0;text-align:center;color:#ffffff;font-family:Georgia,serif;font-size:13px;font-weight:700;">{{partnerName}}</td></tr>
        <tr><td style="background:#ffffff;padding:18px 0;text-align:center;font-family:Georgia,serif;font-size:34px;font-weight:900;color:{{partnerColor}};">{{partnerScore}}</td></tr>
      </table>
    </td>
  </tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->`;

const RECAP_SCOREBOARD = `<!--[if mso]><table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr><td align="center"><![endif]-->
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px auto;border-collapse:separate;">
  <tr><td style="border-radius:12px;padding:8px;">
  <table role="presentation" cellpadding="0" cellspacing="0">
    <tr>
      <td style="width:130px;border-radius:12px;overflow:hidden;border:1px solid {{recipientColor}}22;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
          <tr><td style="background:{{recipientColor}};padding:10px 0;text-align:center;color:#ffffff;font-family:Georgia,serif;font-size:13px;font-weight:700;">{{recipientName}}</td></tr>
          <tr><td style="background:#ffffff;padding:18px 0;text-align:center;font-family:Georgia,serif;font-size:34px;font-weight:900;color:{{recipientColor}};">{{recipientScore}}</td></tr>
        </table>
      </td>
      <td style="padding:0 14px;font-family:Georgia,serif;font-size:16px;font-weight:900;color:#aaaaaa;vertical-align:middle;">vs.</td>
      <td style="width:130px;border-radius:12px;overflow:hidden;border:1px solid {{partnerColor}}22;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
          <tr><td style="background:{{partnerColor}};padding:10px 0;text-align:center;color:#ffffff;font-family:Georgia,serif;font-size:13px;font-weight:700;">{{partnerName}}</td></tr>
          <tr><td style="background:#ffffff;padding:18px 0;text-align:center;font-family:Georgia,serif;font-size:34px;font-weight:900;color:{{partnerColor}};">{{partnerScore}}</td></tr>
        </table>
      </td>
    </tr>
  </table>
  </td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->`;

const CTA_BUTTON = `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px auto;">
  <tr>
    <td style="background:{{recipientColor}};border-radius:10px;padding:13px 32px;text-align:center;">
      <a href="{{appUrl}}" style="color:#ffffff;font-family:Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;display:inline-block;">{{ctaText}}</a>
    </td>
  </tr>
</table>`;

// ─── Full HTML Templates ───

const TEMPLATES = {
  // ── Template 1: Lead Change — Trailing Player ──
  lead_change_trailer: {
    subject: "{{partnerName}} just took the lead.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <!-- Header -->
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">{{partnerName}} just took the lead.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <!-- Divider -->
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <!-- Body -->
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">The scoreboard just flipped. {{partnerName}} pulled ahead. You've got until Saturday to answer back.</p>
  </td></tr>
  <!-- Scoreboard -->
  <tr><td style="padding:8px 32px;">
    ${SCOREBOARD}
  </td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },

  // ── Template 2: Lead Change — Leading Player ──
  lead_change_leader: {
    subject: "You just took the lead.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">You just took the lead.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">You're in front, but don't get comfortable &mdash; {{partnerName}} doesn't stay quiet for long. Keep checking things off.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },

  // ── Template 3: Tight Race ──
  tight_race: {
    subject: "This one's going to the wire.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">This one's going to the wire.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">One point separates you with two days left. This is anybody's game. One completed task could flip the whole thing.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },

  // ── Template 4: Quiet Week Nudge ──
  quiet_week: {
    subject: "Hello? Anyone home?",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">Hello? Anyone home?</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">It's Wednesday and the scoreboard is practically empty. Somebody needs to make a move &mdash; the tasks aren't going to complete themselves.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },

  // ── Template 5: Blowout Alert ──
  blowout: {
    subject: "This is getting out of hand.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">This is getting out of hand.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">This is officially a blowout. At this rate, you might want to start thinking about which challenge you're picking. Or &mdash; plot twist &mdash; stage a historic comeback.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },

  // ── Template 6: Weekly Recap — Winner ──
  recap_winner: {
    subject: "Final score: {{recipientName}} {{recipientScore}}, {{partnerName}} {{partnerScore}}.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">Final score is in.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">The whistle blows &mdash; <strong>you win this week.</strong> {{partnerName}} is picking a challenge right now. Enjoy it &mdash; you earned it. New week starts now.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${RECAP_SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },

  // ── Template 7: Weekly Recap — Loser ──
  recap_loser: {
    subject: "Final score: {{partnerName}} {{partnerScore}}, {{recipientName}} {{recipientScore}}.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">Final score is in.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">Tough week &mdash; <strong>{{partnerName}} takes it {{partnerScore}}-{{recipientScore}}.</strong> Time to pick your challenge. Head to The Love Ledger to choose from this week's three options. Clean slate starts now.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${RECAP_SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },

  // ── Template 8: First Points ──
  first_points: {
    subject: "The scoreboard is live.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">The scoreboard is live.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">First points are on the board &mdash; the week has officially begun. Time to start checking things off before {{partnerName}} runs away with it.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },
  // ── Template 9: Score Change (fallback) ──
  score_change: {
    subject: "The scoreboard just moved.",
    html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#fafafa;font-family:Helvetica,Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" width="480" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
  <tr><td style="padding:32px 32px 0;text-align:center;">
    <p style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1a1a2e;margin:0 0 4px;">The scoreboard just moved.</p>
    <p style="font-size:12px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; {{weekLabel}}</p>
  </td></tr>
  <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #f0f0f0;"></div></td></tr>
  <tr><td style="padding:16px 32px 0;">
    <p style="font-size:14px;line-height:1.7;color:#666666;margin:0;">Things are heating up. Check in to see where you stand &mdash; and maybe knock a few tasks off the list while you're at it.</p>
  </td></tr>
  <tr><td style="padding:8px 32px;">
    ${SCOREBOARD}
  </td></tr>
  <tr><td style="padding:0 32px 8px;">
    ${CTA_BUTTON}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;text-align:center;">
    <p style="font-size:11px;color:#bbbbbb;margin:0;">The Love Ledger &mdash; thelovelegder.com</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`,
  },
};

// ─── Build + Export ───

function buildEmailHtml(type, vars) {
  const template = TEMPLATES[type];
  if (!template) return "<p>Unknown email type</p>";
  return renderVars(template.html, vars);
}

function getSubject(type, vars) {
  const template = TEMPLATES[type];
  if (!template) return "The Love Ledger";
  return renderVars(template.subject, vars);
}

module.exports = { buildEmailHtml, getSubject };
