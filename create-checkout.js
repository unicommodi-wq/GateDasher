export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).send('Method not allowed');
  const ACCESS_TOKEN=process.env.SQUARE_ACCESS_TOKEN;
  const LOCATION_ID=process.env.SQUARE_LOCATION_ID;
  const ENV=(process.env.SQUARE_ENV||'SANDBOX').toUpperCase();
  const BASE=ENV==='PRODUCTION'?'https://connect.squareup.com':'https://connect.squareupsandbox.com';
  if(!ACCESS_TOKEN||!LOCATION_ID) return res.status(500).json({error:'Missing env vars'});
  const body=await req.json?.()||req.body||{};
  const items=body.items||[];
  const lineItems=items.map(it=>({name:it.name||'Item',quantity:'1',base_price_money:{amount:it.price_cents||100,currency:'USD'}}));
  const resp=await fetch(`${BASE}/v2/online-checkout/payment-links`,{
    method:'POST',
    headers:{'Authorization':`Bearer ${ACCESS_TOKEN}`,'Content-Type':'application/json','Square-Version':'2024-06-20'},
    body:JSON.stringify({idempotency_key:crypto.randomUUID(),order:{location_id:LOCATION_ID,line_items:lineItems}})
  });
  const data=await resp.json();
  return res.status(resp.ok?200:500).json(resp.ok?{url:data.payment_link?.url}:data);
}