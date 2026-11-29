export const NAMES={"BTC": "Bitcoin", "ETH": "Ethereum", "BNB": "BNB", "SOL": "Solana", "XRP": "XRP", "ADA": "Cardano", "DOGE": "Dogecoin", "TRX": "TRON", "LTC": "Litecoin", "AVAX": "Avalanche", "DOT": "Polkadot", "LINK": "Chainlink", "POL": "Polygon", "SHIB": "Shiba Inu", "BCH": "Bitcoin Cash", "NEAR": "NEAR", "UNI": "Uniswap", "ATOM": "Cosmos", "XLM": "Stellar", "ETC": "Ethereum Classic", "FIL": "Filecoin", "APT": "Aptos", "ARB": "Arbitrum", "OP": "Optimism", "SUI": "Sui", "PEPE": "Pepe", "AAVE": "Aave", "INJ": "Injective", "HBAR": "Hedera", "ICP": "Internet Computer", "ZEC": "Zcash", "HYPE": "Hyperliquid", "TAO": "Bittensor", "RENDER": "Render", "FET": "Fetch.ai", "IMX": "Immutable", "GRT": "The Graph", "ALGO": "Algorand", "VET": "VeChain", "SAND": "The Sandbox", "MANA": "Decentraland", "CRV": "Curve", "LDO": "Lido DAO", "RUNE": "THORChain", "SEI": "Sei", "TIA": "Celestia", "WLD": "Worldcoin", "ENA": "Ethena", "JUP": "Jupiter", "ONDO": "Ondo", "PENDLE": "Pendle", "BONK": "Bonk", "WIF": "dogwifhat", "FLOKI": "Floki", "XTZ": "Tezos", "THETA": "Theta", "AXS": "Axie Infinity", "GALA": "Gala", "CAKE": "PancakeSwap", "QNT": "Quant", "STX": "Stacks", "EGLD": "MultiversX", "S": "Sonic", "PAXG": "PAX Gold", "ENS": "ENS", "COMP": "Compound", "SNX": "Synthetix", "DYDX": "dYdX", "TRUMP": "Official Trump", "WLFI": "World Liberty", "PUMP": "Pump.fun"};
export const TRADING=new Set(["BTC", "ETH", "BNB", "SOL", "XRP", "ADA", "DOGE", "TRX", "LTC", "AVAX", "DOT", "LINK", "POL", "SHIB", "BCH", "NEAR", "UNI", "ATOM", "XLM", "ETC", "FIL", "APT", "ARB", "OP", "SUI", "PEPE", "AAVE", "INJ", "HBAR", "ICP", "ZEC", "HYPE", "TAO", "RENDER", "FET", "IMX", "GRT", "ALGO", "VET", "SAND", "MANA", "CRV", "LDO", "RUNE", "SEI", "TIA", "WLD", "ENA", "JUP", "ONDO", "PENDLE", "BONK", "WIF", "FLOKI", "XTZ", "THETA", "AXS", "GALA", "CAKE", "QNT", "STX", "EGLD", "S", "PAXG", "ENS", "COMP", "SNX", "DYDX", "TRUMP", "WLFI", "PUMP"]);
export const HOST="chainbeat.pages.dev";
export function coinMeta(sym){const n=NAMES[sym];return{title:n+" ("+sym+") Live Price in USDT | Chainbeat",desc:n+" ("+sym+") live price against USDT on Binance with a chart, 24h statistics and news. For information only, not investment advice.",intro:n+" ("+sym+") page: price against USDT on Binance with a chart, 24h statistics and news. Numbers load live in the page and are for information only, not investment advice."}}
export async function page(request,env,path,meta,show,about){
  const u=new URL(request.url);u.pathname="/";u.search="";
  const r=await env.ASSETS.fetch(new Request(u.toString(),{headers:request.headers}));
  const canon="https://"+HOST+path;
  const at=(k,v)=>({element(e){e.setAttribute(k,v)}});
  const txt=(t)=>({element(e){e.setInnerContent(t)}});
  const raw=(t)=>({element(e){e.setInnerContent(t,{html:true}})});
  let h=new HTMLRewriter().on("title",txt(meta.title)).on('meta[name="description"]',at("content",meta.desc)).on('link[rel="canonical"]',at("href",canon))
   .on('meta[property="og:title"]',at("content",meta.title)).on('meta[property="og:description"]',at("content",meta.desc)).on('meta[property="og:url"]',at("content",canon))
   .on("#home",at("class","home hide")).on("#"+show,at("class","det show"));
  if(meta.name){h=h.on("#dName",txt(meta.name)).on("#crumbName",txt(meta.name)).on("#dIntro",txt(meta.intro))}
  if(about){h=h.on("#dAbout",raw(about)).on("#aName",txt(meta.name||""))}
  const out=new Response(h.transform(r).body,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300"}});
  return out}
