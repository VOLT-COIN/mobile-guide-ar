export async function onRequestGet(){
  const out={};
  const urls=["https://data-api.binance.vision/api/v3/ticker/24hr?symbol=BTCUSDT","https://api.binance.com/api/v3/ticker/24hr?symbol=BTCUSDT","https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"];
  for(const u of urls){
    const t0=Date.now();
    try{const r=await fetch(u);const t=await r.text();out[u]={status:r.status,ms:Date.now()-t0,body:t.slice(0,220)}}
    catch(e){out[u]={error:String(e).slice(0,220),ms:Date.now()-t0}}
  }
  return new Response(JSON.stringify(out,null,1),{headers:{"content-type":"application/json","cache-control":"no-store"}})
}
