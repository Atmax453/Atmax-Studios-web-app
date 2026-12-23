/* Emails to clients. The invoice PDF and every amount come from the booking site's own code (book/shared.js and book/bill.js). */
const SHORT = (t, n) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trim() + "\u2026" : t; };
/* a name typed into the form can never carry a link into someone's inbox */
const safeName = (n) => { n = SHORT(clean(n), 40); return /https?:|www\.|[/@<>\\]|\.\w{2,}/i.test(n) ? "" : n; };
const M2 = (a) => `GH\u20B5${esc(String(a).replace(/\.00$/, ""))}`;
const box = (big, small, bg, fg) => row(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="background:${bg};border-radius:14px;padding:20px 16px;${F}color:${fg}"><div style="font-size:15px;line-height:1.4">${small}</div><div style="font-size:36px;font-weight:bold;line-height:1.15;padding-top:4px">${big}</div></td></tr></table>`);
const text = (h) => row(`<div style="${F}font-size:16px;line-height:1.6">${h}</div>`);
const table = (L) => row(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${L.map((x, i) => `<tr><td valign="top" style="${F}font-size:15px;line-height:1.45;color:${x[2] ? "#1a1416" : "#5d5254"};${x[2] ? "font-weight:bold;" : ""}padding:10px 12px 10px 0;${i ? "border-top:1px solid #eee6e4" : ""}">${esc(x[0])}</td><td valign="top" align="right" style="${F}font-size:16px;line-height:1.45;white-space:nowrap;${x[2] ? "font-weight:bold;" : ""}padding:10px 0;${i ? "border-top:1px solid #eee6e4" : ""}">${esc(x[1])}</td></tr>`).join("")}</table>`);

export async function client(p, src, now) {
  const m = p.bk, A = site(src), b = src.b, c = A.calc(b), f = A.facts(b), G = A.GH, ref = b.ref, acc = b.status === "accepted", tour = A.isT(b), name = safeName(b.name), hi = name ? `Hello ${esc(name)}. ` : "";
  const k = A.pk(b.pk), days = A.daysOf(b).sort(), M = A.meetOf(b), T = { ...b, days, cat: k.cat, service: k.name, kind: b.kind || "", time: M[0]?.t || "" }, W = span(days);
  const link = `${SITE}/book/?b=${encodeURIComponent(ref)}#my-booking`, chat = `https://wa.me/${A.intl(A.DB.set.agency)}?text=${encodeURIComponent(`Hello ATMAX STUDIOS, I am writing about booking ${ref}.`)}`;
  const see = (l) => row(btn(link, l || "See your booking", "#d6202b", "#ffffff"), "4px 28px 10px") + row(btn(chat, "Message us on WhatsApp", "#f3ecea", "#1a1416"), "0 28px 26px");
  const date = row(tile(T, now)), pic = `<tr><td><img src="${SITE}/assets/mail/${photo(T)}.jpg" width="580" alt="" style="display:block;width:100%;height:auto;border:0"></td></tr>`;
  const foot = `Booking number ${esc(ref)}. To see it, use this number and the WhatsApp number you booked with. Questions? Reply to this email. If you did not make this booking, you can ignore it.`;
  const meet = M.map((x) => [nice(x.d), [clock(x.t), tour ? x.at : b.place].filter(Boolean).join(", ")]).filter((x) => x[1]);
  const where = meet.length ? row(`<div style="${F}font-size:17px;font-weight:bold;padding-bottom:4px">${tour ? "Where we meet" : "Where and when we arrive"}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${meet.slice(0, 8).map((x, i) => `<tr><td width="96" valign="top" style="${F}font-size:15px;line-height:1.45;color:#7a6f70;padding:9px 12px 9px 0;${i ? "border-top:1px solid #eee6e4" : ""}">${x[0]}</td><td valign="top" style="${F}font-size:16px;line-height:1.45;padding:9px 0;${i ? "border-top:1px solid #eee6e4" : ""}">${esc(SHORT(x[1], 160))}</td></tr>`).join("")}</table>`) : "";
  const pays = A.DB.set.momo ? `Send MoMo to <b>${esc(A.DB.set.momo)}</b>${A.DB.set.momoName ? ` (${esc(A.DB.set.momoName)})` : ""} and use <b>${esc(ref)}</b> as the reference. Then open your booking and tap \u201CI have paid\u201D.` : `We will send the payment details on WhatsApp. Use <b>${esc(ref)}</b> as the reference.`;
  const sums = c.priced ? table(f.S.map((s) => [s[0], s[1], s[2]])) : "", owe = c.priced && c.bal > 0 ? box(G(c.now), esc(A.dueT(b, c)), "#faf3f1", "#1a1416") + text(`${pays} ${A.PAYUS}`) : "";
  const att = "Your invoice is attached as a PDF.", secured = c.priced && c.paid > 0 && c.paid >= c.dep;
  let subject, h, sub, body, pdf = false, t = m.t;
  if (t === "accepted" && !c.priced) t = "accepted0";
  if (/^(copy|updated|due)$/.test(t) && (!acc || !c.priced)) return null;   // nothing to bill yet
  if (t === "due" && (c.paid > 0 || c.wait.length)) return null;
  if (t === "soon" && !acc) return null;
  switch (t) {
    case "got": if (!c.priced && !tour) {
        subject = `We have your quote request, ${ref}`; h = "We have your quote request"; sub = `${svc(T)}, ${W}`;
        const ask = `https://wa.me/${A.intl(A.DB.set.agency)}?text=${encodeURIComponent(`Hello ATMAX STUDIOS, I asked for a quote, booking number ${ref}. Here is what I have in mind: `)}`;
        body = pic + "@" + date + text(`${hi}Thank you for choosing ATMAX STUDIOS. We will message you on WhatsApp to talk about what you need and agree on a price. <b>You pay nothing now.</b>`) + where + row(btn(ask, "Talk to us on WhatsApp", "#128c4a", "#ffffff"), "4px 28px 10px") + row(btn(link, "See your request", "#f3ecea", "#1a1416"), "0 28px 26px"); break;
      }
      subject = `We have your booking request, ${ref}`; h = "We have your request"; sub = `${svc(T)}, ${W}`;
      body = pic + "@" + date + text(`${hi}Thank you for choosing ATMAX STUDIOS. We will check your date and answer you soon. <b>You pay nothing now.</b> When we accept, we email your invoice here.`) + where + see(); break;
    case "accepted": subject = `Your booking is accepted, invoice ${ref}`; h = secured ? "Your date is secured" : "Your booking is accepted"; sub = `${svc(T)}, ${W}`; pdf = true;
      body = pic + "@" + date + text(`${hi}Good news, we are free on your date. ${att}${secured || c.bal <= 0 ? "" : " Your date is secured once we receive the deposit."}`) + owe + sums + where + see(); break;
    case "accepted0": subject = `Your booking is accepted, ${ref}`; h = "Your booking is accepted"; sub = `${svc(T)}, ${W}`;
      body = pic + "@" + date + text(`${hi}Good news, we are free on your date. We will send your price next.`) + where + see(); break;
    case "copy": subject = `Your invoice ${ref} from ATMAX STUDIOS`; h = c.bal > 0 ? "Here is your invoice" : "Your invoice, fully paid"; sub = `${svc(T)}, ${W}`; pdf = true; body = "@" + text(`${hi}${att}`) + owe + sums + date + see(); break;
    case "updated": subject = `Your booking has changed, ${ref}`; h = "Your booking has changed"; sub = `${svc(T)}, ${W}`; pdf = true;
      body = "@" + warn((m.changes || []).map((x) => `<b>${esc(x)}</b>`).join("<br>")) + text(`${hi}The new invoice is attached as a PDF. Please use this one and ignore the older copy.`) + date + sums + owe + where + see(); break;
    case "checking": subject = `We are checking your payment, ${ref}`; h = "We are checking your payment"; sub = "Nothing more to do for now.";
      body = "@" + box(M2(m.amt), `Transaction ID <b>${esc(m.code)}</b>`, "#faf3f1", "#1a1416") + text(`${hi}Thank you for telling us. We will check our MoMo and email your receipt once we see the money.`) + see(); break;
    case "paid": subject = c.bal <= 0 ? `Fully paid, thank you. Receipt ${ref}` : `We received your payment, ${ref}`; h = "We received your payment"; sub = c.priced && c.bal <= 0 ? "Your invoice is fully paid. Thank you." : secured && days[0] >= now ? `Thank you. Your date, ${W}, is secured.` : "Thank you."; pdf = c.priced;
      body = "@" + box(M2(m.amt), "Received", "#0b7a3b", "#ffffff") + text(`${hi}${pdf ? "Your updated invoice is attached as a PDF. Keep it as your receipt." : ""}${c.priced && c.bal > 0 ? ` ${c.paid < c.dep ? `${G(c.now)} of the deposit is still to be paid.` : c.trDue > 0 ? `${G(c.trDue)} for our team\u2019s travel is due ${A.trBy(b)}. The rest is due before we deliver your final files.` : `The balance of <b>${G(c.bal)}</b> is due before we deliver your final files.`}` : ""}`) + sums + (days.at(-1) >= now ? date : "") + see(); break;
    case "refund": subject = `Your refund, ${ref}`; h = "We recorded your refund"; sub = svc(T); pdf = c.priced; body = "@" + box(M2(m.amt), "Refunded", "#faf3f1", "#1a1416") + text(`${hi}We recorded this refund on your booking.${pdf ? " " + att : ""} If the money has not reached you, message us.`) + see(); break;
    case "notfound": subject = `We could not find your payment, ${ref}`; h = "We could not find your payment"; sub = svc(T);
      body = "@" + box(esc(G(b.rej?.amt || 0)), `Transaction ID <b>${esc(b.rej?.code || "")}</b>`, "#fff4d6", "#4d3a00") + text(`${hi}We looked in our MoMo and did not see this payment. Check the transaction ID in your MoMo message, then send it again from your booking. If you think we are wrong, message us and we will look again.`) + see("Send the ID again"); break;
    case "travel": subject = `Your travel price is ready, ${ref}`; h = "Your travel price is ready"; sub = `${svc(T)}, ${W}`;
      body = "@" + box(esc(G(b.tq?.a || 0)), "Transport for our team", "#faf3f1", "#1a1416") + text(`${hi}You asked us to arrange travel for our team.${b.tq?.d ? ` This covers: ${esc(SHORT(b.tq.d, 200))}.` : ""} It is separate from your photo and video price. We add it to your invoice only if you say yes. You can also arrange the travel yourself.`) + see("Answer in your booking"); break;
    case "declined": subject = `About your booking request, ${ref}`; h = "We are not free on this date"; sub = `${svc(T)}, ${W}`;
      body = "@" + text(`${hi}Thank you for choosing ATMAX STUDIOS. We are sorry, we cannot take this booking on ${esc(W)}. You owe nothing. If another date works for you, tell us and we will gladly check it.`) + row(btn(SITE + "/book/", "Choose another date", "#d6202b", "#ffffff"), "4px 28px 10px") + row(btn(chat, "Message us on WhatsApp", "#f3ecea", "#1a1416"), "0 28px 26px"); break;
    case "cancelled": subject = `Your booking is cancelled, ${ref}`; h = "Your booking is cancelled"; sub = `${svc(T)}, ${W}`;
      body = "@" + text(`${hi}We have closed this booking and you do not need to pay anything more.${c.paid > 0 ? ` You paid ${G(c.paid)}. We will message you about it.` : ""} If you did not expect this, message us right away.`) + row(btn(chat, "Message us on WhatsApp", "#d6202b", "#ffffff"), "4px 28px 26px"); break;
    case "due": subject = `Your date is not secured yet, ${ref}`; h = "Your date is not secured yet"; sub = `${svc(T)}, ${W}`; pdf = true;
      body = "@" + text(`${hi}A small reminder about your deposit. Until we receive it, another client can book the same day.`) + owe + date + see("Open your booking"); break;
    case "soon": subject = `Your shoot is ${away(days[0], now).toLowerCase()}, ${ref}`; h = `Your shoot is ${away(days[0], now).toLowerCase()}`; sub = svc(T); pdf = c.priced && c.bal > 0;
      body = pic + "@" + date + where + (c.priced && c.bal > 0 && (c.paid < c.dep || c.trDue > 0) ? owe : "") + text(`${hi}We are looking forward to it. If the place or time has changed, message us now.${A.DB.set.agency ? ` You can also call ${esc(A.DB.set.agency)}.` : ""}`) + see(); break;
    case "delivered": subject = `Your files are ready, ${ref}`; h = "Your files are ready"; sub = svc(T); pdf = c.priced;
      body = pic + "@" + text(`${hi}We have delivered your final files. If you have not received them, message us on WhatsApp. Thank you for letting us tell your story.${pdf ? " " + att : ""}`) + see(); break;
    default: return null;
  }
  const html = shell(sub, body.replace("@", () => h1(h, sub)), foot);
  const plainText = [h, sub, ...(m.changes || []), c.priced && acc ? f.S.map((s) => `${s[0]}: ${s[1]}`).join("\n") : "", owe && pdf ? `${A.dueT(b, c)}: ${G(c.now)}` : "", `Your booking: ${link}`, `WhatsApp: ${A.DB.set.agency}`, `Booking number: ${ref}`].filter(Boolean).join("\n\n");
  let files = [];
  if (pdf) { const x = await A.pdf(b); files = [{ filename: x.name, content: new Uint8Array(await x.blob.arrayBuffer()), contentType: "application/pdf" }]; }
  return { subject, html, text: plainText, files };
}
