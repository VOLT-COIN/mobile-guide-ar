// Live, server-rendered summary text for coin pages.
// Built from the same public Binance feed the page uses, so the text is always
// current and never invented. If the feed is unreachable we return null and the
// page simply renders without the block.
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function num(v) {
  const n = +v;
  if (!isFinite(n)) return "";
  if (n >= 1000) return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (n >= 1) return n.toFixed(3);
  if (n >= 0.01) return n.toFixed(4);
  return n.toPrecision(3);
}

function big(v) {
  const n = +v;
  if (!isFinite(n)) return "";
  if (n >= 1e9) return (n / 1e9).toFixed(2) + " billion";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + " million";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + " thousand";
  return n.toFixed(0);
}

function stamp(d) {
  const p = (x) => ("0" + x).slice(-2);
  return p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()) + " UTC on " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear();
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const LINKS = '<p class="note">New to the numbers? <a href="/learn/how-to-read-a-candlestick-chart">How to read a candlestick chart</a> &middot; <a href="/learn/market-cap-volume-and-24h-change">Market cap, volume and 24h change</a> &middot; <a href="/learn/fees-slippage-and-spread">Fees, spread and slippage</a></p>';

export async function ticker(sym) {
  const key = new Request("https://chainbeat.pages.dev/__cb_cache/ticker24/" + sym);
  let hit = null;
  try { hit = await caches.default.match(key); } catch (e) { hit = null; }
  if (hit) {
    try { return await hit.json(); } catch (e) { /* fall through to network */ }
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2500);
  try {
    const r = await fetch("https://data-api.binance.vision/api/v3/ticker/24hr?symbol=" + sym + "USDT", { signal: ctrl.signal, cf: { cacheTtl: 30, cacheEverything: true } });
    if (!r.ok) return null;
    const j = await r.json();
    if (!j || j.lastPrice == null) return null;
    try {
      await caches.default.put(key, new Response(JSON.stringify(j), { headers: { "content-type": "application/json", "cache-control": "max-age=45" } }));
    } catch (e) { /* cache is best effort */ }
    return j;
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function aboutHtml(sym, name, t) {
  if (!t) return "";
  const last = num(t.lastPrice), chg = +t.priceChangePercent, hi = num(t.highPrice), lo = num(t.lowPrice);
  if (!last) return "";
  const dir = chg >= 0 ? "up" : "down";
  const word = chg >= 0 ? "up" : "down";
  const vol = big(t.quoteVolume);
  const trades = +t.count > 0 ? " There were " + (+t.count).toLocaleString("en-US") + " separate trades in that period." : "";
  const p1 = "<p><b>" + esc(name) + " (" + esc(sym) + ")</b> is trading at <b>" + last + " USDT</b> on Binance at " + stamp(new Date()) + ", " + word + ' <span class="' + dir + '">' + Math.abs(chg).toFixed(2) + "%</span> over the past 24 hours. In that period " + esc(sym) + " moved between " + lo + " and " + hi + " USDT" + (vol ? " and " + vol + " USDT changed hands" : "") + "." + trades + " This page carries the live price, a chart from 24 hours to one year, the 24-hour statistics and the latest headlines that mention " + esc(name) + ".</p>";
  const p2 = '<p class="note">Prices come from the Binance public market data feed and refresh about once a second while the page is open. Values are in USDT, a dollar-linked stablecoin, so they are not exactly US dollar prices. For information only, not investment advice.</p>';
  return p1 + p2 + LINKS;
}
