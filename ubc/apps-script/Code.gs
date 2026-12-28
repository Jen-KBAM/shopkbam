// UBC sandbox-only Apps Script adapter. Do not copy into the live MJHS project.
// Install with generated Index.html and Catalog.gs. No production checkout is implemented.
const UBC_COLLECTION = 'COL-UBC';
const SQUARE_SANDBOX = 'https://connect.squareupsandbox.com/v2/online-checkout/payment-links';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('United Basketball Club | KBAM');
}
function sandboxAvailable() {
  const p = PropertiesService.getScriptProperties();
  return p.getProperty('UBC_SANDBOX_ENABLED') === 'true' &&
    !!p.getProperty('UBC_SANDBOX_TOKEN') && !!p.getProperty('UBC_SANDBOX_LOCATION') &&
    !!p.getProperty('UBC_TEST_SHEET_ID');
}
// Owner-run only: run this from the Apps Script editor, not from the storefront.
// A trailing underscore prevents google.script.run clients from invoking it.
function setupUbcTestSheet_() {
  const sheet = SpreadsheetApp.create('KBAM UBC — SANDBOX Orders');
  sheet.getSheets()[0].setName('Orders').appendRow([
    'Order ID','Collection ID','Created At','Fulfillment Method','Subtotal','Shipping','Total before tax',
    'Payment Method','Payment Status','Square Order ID','Square Payment Link ID','Order Status'
  ]);
  sheet.insertSheet('Order Items').appendRow([
    'Order ID','Product ID','Design ID','Garment','Color','Size','Placement','Personalization JSON',
    'Quantity','Unit Price','Line Total','Artwork Colorway'
  ]);
  PropertiesService.getScriptProperties().setProperty('UBC_TEST_SHEET_ID',sheet.getId());
  return sheet.getUrl();
}
function validatedQuote_(lines,method) {
  if(!['pickup','ship'].includes(method)||!Array.isArray(lines)||!lines.length||lines.length>50)throw Error('Invalid cart.');
  let subtotal=0,totalQuantity=0;
  const items=lines.map(l=>{
    const g=UBC.garments.find(x=>x.id===l.garment),d=UBC.designs.find(x=>x.id===l.design);
    if(!g||!d||d.pending||['button-photo','ornament-photo'].includes(g.id)||!UBC.compatible(d,g)||
      !UBC.sizeOptions(d,g).includes(l.size)||UBC.artworkFor(d,l.color).pending||!UBC.colorOptions(d,g).includes(l.color)||
      !UBC.placementOptions(d,g).includes(l.placement)||!Number.isInteger(l.quantity)||
      l.quantity<1||l.quantity>99)throw Error('An item is not eligible for a sandbox checkout.');
    totalQuantity+=l.quantity;
    if(totalQuantity>100)throw Error('Cart quantity exceeds the test limit.');
    const personal={};
    const submitted=l.personalization||{};
    if(g.id==='backpack'||['button-number','decal-number'].includes(g.id)){
      if(g.id==='backpack')personal.name=String(submitted.name||'').trim().slice(0,50);
      personal.number=String(submitted.number||'').trim().slice(0,12);
      if(['button-number','decal-number'].includes(g.id)&&!personal.number)throw Error('A jersey number is required.');
    }
    const price=UBC.linePrice(g,l.size,personal),cents=Math.round(price*100);
    subtotal+=cents*l.quantity;
    return {garment:g.id,design:d.id,name:g.name,designName:d.name,size:l.size,color:l.color,placement:l.placement,personalization:personal,artwork:UBC.artworkFor(d,l.color).label,quantity:l.quantity,cents};
  });
  const shipping=UBC.estimateShipping(items,method);
  if(shipping.quote)throw Error('Shipping must be quoted individually for this order.');
  return {items,subtotal,shipping:Math.round(shipping.price*100),method};
}
// Sandbox only. No real money and no live Square token. Square collects dummy customer/address
// info on its hosted checkout, not in the storefront. This does not calculate real sales tax.
function createUbcSandboxCheckout(lines,method) {
  if(!sandboxAvailable())throw Error('Sandbox checkout is not enabled.');
  const p=PropertiesService.getScriptProperties(),quote=validatedQuote_(lines,method);
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try{
    const ss=SpreadsheetApp.openById(p.getProperty('UBC_TEST_SHEET_ID'));
    if(ss.getName()!=='KBAM UBC — SANDBOX Orders')throw Error('Incorrect test sheet. Refusing to write.');
    const orders=ss.getSheetByName('Orders'),items=ss.getSheetByName('Order Items');
    if(!orders||!items)throw Error('Test order tabs are missing.');
    const id='UBC-TEST-'+Utilities.getUuid();
    const request={idempotency_key:id,order:{location_id:p.getProperty('UBC_SANDBOX_LOCATION'),reference_id:id,
      line_items:quote.items.map(i=>({name:[i.designName,i.name,i.color,i.size,i.placement,i.artwork].join(' / ').slice(0,255),
        quantity:String(i.quantity),base_price_money:{amount:i.cents,currency:'USD'}}))},
      checkout_options:{ask_for_shipping_address:method==='ship'}};
    if(method==='ship')request.checkout_options.shipping_fee={name:'Estimated UBC shipping',charge:{amount:quote.shipping,currency:'USD'}};
    const response=UrlFetchApp.fetch(SQUARE_SANDBOX,{method:'post',contentType:'application/json',
      headers:{Authorization:'Bearer '+p.getProperty('UBC_SANDBOX_TOKEN'),'Square-Version':'2026-12-16'},
      payload:JSON.stringify(request),muteHttpExceptions:true});
    const data=JSON.parse(response.getContentText());
    if(response.getResponseCode()<200||response.getResponseCode()>=300||!data.payment_link||!data.payment_link.url)throw Error('Square sandbox checkout creation failed.');
    const link=data.payment_link;
    // Never treat a created payment link or redirect as a paid order.
    orders.appendRow([id,UBC_COLLECTION,new Date(),method,quote.subtotal/100,quote.shipping/100,
      (quote.subtotal+quote.shipping)/100,'Square sandbox','UNPAID',link.order_id||'',link.id||'','TEST ONLY']);
    items.getRange(items.getLastRow()+1,1,quote.items.length,12).setValues(quote.items.map(i=>[
      id,i.garment,i.design,i.name,i.color,i.size,i.placement,JSON.stringify(i.personalization),i.quantity,i.cents/100,i.cents*i.quantity/100,i.artwork
    ]));
    return {url:link.url,orderId:id};
  }finally{lock.releaseLock()}
}
