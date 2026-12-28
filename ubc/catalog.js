/* UBC catalog staging. All sizes/colors and prices are proposals pending supplier confirmation. */
(function(root,factory){const value=factory();if(typeof module==='object')module.exports=value;else root.UBC=value})(typeof globalThis!=='undefined'?globalThis:this,function(){
// December 2026 Identity System V1, pp. 7-10. Blank colors are not verified supplier stock.
const identityColors={'United Orange':'#F76900',Navy:'#0A1F44','Summitt Blue':'#7BAFD4','Athletic Gray':'#97999B',White:'#FFFFFF',Black:'#111111'};
const colors={White:identityColors.White,'United Orange':identityColors['United Orange'],Navy:identityColors.Navy,'Summitt Blue':identityColors['Summitt Blue'],'Vintage Cream':'#EFE6D2',Black:identityColors.Black,Gray:identityColors['Athletic Gray'],'Royal Blue':'#0033A0'};
const pendingGearColors=['Royal Blue']; // gear only; guide p. 19 lists sign-off as open
const paymentMethod='Square';
const all=Object.keys(colors), neutral=['White','Black','Navy','Gray','Vintage Cream'], dark=['Black','Navy','Gray'], adult=['XS','S','M','L','XL','2XL','3XL','4XL'], youth=['Youth XXS','Youth XS','Youth S','Youth M','Youth L','Youth XL'], women=['XS','S','M','L','XL','2XL'];
// Source: MJHS staging Garment Catalog and Product Garments. Youth blanks require their own supplier SKU.
const make=(id,name,category,type,price,oz,sizes=adult,availableColors=all,style='',source='MJHS',quote=false)=>({id,name,category,type,price,oz,sizes,colors:availableColors,style,source,quote});
const garments=[
make('ringspun','Premium Ringspun Tee','Everyday','tee',23,7,[...adult,'5XL','6XL',...youth],all,'Next Level 3600 (adult)'),
make('performance-tee','Performance Tee','Activewear','tee',25,6,[...adult,'5XL','6XL',...youth],all,'A4 N3142 (adult)'),
make('performance-ls','Performance Long Sleeve','Activewear','tee',26,8,[...adult.slice(0,7),...youth],all,'A4 N3165 (adult)'),
make('heavy-tee','Heavyweight Tee','Everyday','tee',26,9,adult.slice(1),all,'Comfort Colors 1717'),
make('heavy-ls','Heavyweight Long Sleeve Tee','Everyday','tee',31,12,adult.slice(1),all,'Comfort Colors 6014'),
make('youth-mid','Youth Midweight Tee','Youth','tee',23,5,youth,all,'Gildan 65000B'),
make('ringspun-ls','Premium Ringspun Long Sleeve','Everyday','tee',28,9,[...adult,...youth],all,'Next Level N3601 (adult)'),
make('light-hood','Lightweight Hoodie','Fleece','hoodie',34,14,[...adult.slice(0,7),...youth],all,'District DM139 (adult)'),
make('mid-crew','SoftStyle Midweight Crewneck','Fleece','crew',33,17,[...adult,...youth],all,'Gildan SF000 (adult)'),
make('sponge-crew','Premium Sponge Fleece Crewneck','Fleece','crew',41,18,[...women,...youth],all,'Bella+Canvas 3945 (adult)'),
make('mid-hood','Softstyle Midweight Hoodie','Fleece','hoodie',40,22,[...adult,'5XL',...youth],all,'Gildan SF500 (adult)'),
make('sponge-hood','Premium Sponge Fleece Hoodie','Fleece','hoodie',45,24,[...adult.slice(0,7),...youth],all,'Bella+Canvas 3719 (adult)'),
make('heavy-crew','Heavyweight Crewneck Fleece','Fleece','crew',41,24,adult.slice(0,7),all,'Independent IND3000'),
make('heavy-hood','Heavyweight Hooded Sweatshirt','Fleece','hoodie',45,28,adult.slice(0,7),all,'Independent IND4000'),
make('sponge-mock','Sponge Fleece Mockneck','Specialty fleece','specialtop',47,20,women,neutral,'Pennant 7187'),
make('saltwash-mock','Saltwash Mockneck','Specialty fleece','specialtop',47,20,women,['Black','Gray'],'Pennant 7190'),
make('curve-crew','Women’s Curved Crewneck','Specialty fleece','specialtop',47,20,women,neutral,'Pennant 5463'),
make('oversize-crew','Women’s Oversized Crewneck','Specialty fleece','specialtop',47,22,women,neutral,'Pennant 5478'),
make('sport-hood','Women’s Sport Hoodie','Specialty fleece','specialtop',45,22,women,neutral,'Pennant 5476','MJHS garment; draft price'),
make('wide-sweat','Women’s Wide Leg Sweatpants','Specialty fleece','bottom',50,24,women,dark,'Pennant 8407W'),
make('relax-sweat','Women’s Relaxed Fit Sweatpants','Specialty fleece','bottom',45,23,women,dark,'Pennant 5486'),
make('super10-sweat','Super-10 Sweatpant','Fleece','bottom',45,26,[...adult,...youth],dark,'Pennant 706P (adult)','MJHS garment; draft price'),
make('fleece-short','Women’s Sponge Fleece Short','Specialty fleece','bottom',33,12,women,dark,'Pennant 5505'),
make('oversize-jogger','Women’s Oversize Sponge Fleece Jogger','Specialty fleece','bottom',45,23,women,dark),
make('halfzip-mock','Women’s Half Zip Sponge Fleece Mock','Specialty fleece','quarter',45,20,women,neutral),
make('halfzip-hood','Women’s 1/2 Zip Supersoft Hoodie','Specialty fleece','quarter',55,23,women,neutral,'Pennant 8467'),
make('pocket-mock','Oversized Pocketed Mockneck','Specialty fleece','specialtop',49,24,women,['Black','Gray']),
make('youth-mock','Youth Sponge Fleece Mockneck','Youth','specialtop',47,15,youth,neutral,'','MJHS garment; draft price'),
// New activewear cuts and youth counterparts: no supplier SKU or stock claimed.
make('quarterzip','Performance Quarter-Zip','Activewear','quarter',36,13,[...adult,...youth],all,'','New'),
make('training-hood','Performance Training Hoodie','Activewear','hoodie',38,13,[...adult,...youth],all,'','New'),
make('shooting-shirt','Long Sleeve Shooting Shirt','Activewear','tee',30,8,[...adult,...youth],all,'','New'),
make('sleeveless','Sleeveless Performance Tee','Activewear','tee',25,6,[...adult,...youth],neutral,'','New'),
make('mesh-shorts','Basketball Mesh Shorts','Activewear','bottom',28,9,[...adult,...youth],dark,'','New'),
make('training-shorts','Performance Training Shorts','Activewear','bottom',30,8,[...adult,...youth],dark,'','New'),
make('girls-shorts','Girls’ Performance Shorts','Activewear','bottom',30,7,[...women,...youth],dark,'','New'),
make('warmup-jacket','Full-Zip Warm-Up Jacket','Activewear','quarter',48,16,[...adult,...youth],neutral,'','New'),
make('warmup-pants','Warm-Up Joggers','Activewear','bottom',42,15,[...adult,...youth],dark,'','New'),
make('compression-top','Compression Base Layer','Activewear','tee',30,7,[...adult,...youth],neutral,'','New'),
make('leggings','Girls’ / Women’s Performance Leggings','Activewear','bottom',35,10,[...women,...youth],['Black','Navy'],'','New'),
make('polo','Coaches’ Performance Polo','Activewear','quarter',35,9,adult,neutral,'','New'),
make('youth-fleece-pant','Youth Fleece Sweatpants','Youth','bottom',32,16,youth,dark,'','New'),
make('cap','Cap with Patch','Accessories','accessory',20,5,['One size'],neutral),
make('beanie','Beanie with Patch','Accessories','accessory',15,4,['One size'],dark),
make('backpack','Personalized Backpack','Accessories','accessory',85,35,['One size'],neutral,'Under Armour No Weigh (proposed)','MJHS',true),
make('button-team','Team Button','Accessories','accessory',6,1,['One size'],all),
make('button-number','Custom Number Button','Accessories','accessory',8,1,['One size'],all),
make('button-photo','Photo Button','Accessories','accessory',10,1,['One size'],all,'','MJHS'),
make('decal','Team Decal','Accessories','accessory',6,1,['One size'],all),
make('decal-number','Custom Number Decal','Accessories','accessory',6,1,['One size'],all),
make('ornament','4-inch Ceramic Ornament','Accessories','accessory',14,7,['One size'],all,'','MJHS',true),
make('ornament-photo','4-inch Photo Ornament','Accessories','accessory',16,7,['One size'],all,'','MJHS',true)
];
const core=['tee','crew','hoodie','quarter','bottom','specialtop','accessory'];
const graphic=['tee','crew','hoodie'];
const designs=[
{id:'circle',name:'UBC Four-Star Badge',group:'Core logos',image:'UBC-Badge-Primary.webp',types:core,colors:all,full:true,left:true,description:'Primary club mark: four stars, four values.'},
{id:'wordmark',name:'United Basketball Wordmark',group:'Core logos',image:'UBC-Wordmark-Navy.webp',types:core,colors:all,full:true,left:true,description:'Official Bevan wordmark.'},
{id:'block',name:'UBC Block Logo',group:'Core logos',image:'UBC-Block-Logo-White.webp',types:core,colors:all,full:true,left:true},
{id:'mascot',name:'Kobe the Orange',group:'Graphics',image:'UBC-Kobe-Mascot-Navy.webp',types:['tee','crew','hoodie','specialtop'],colors:all.filter(c=>c!=='Royal Blue'),full:true,left:true,youthOnly:true,description:'Supporting mascot for kids’ gear; supplied uniform art only.'},
// Retain concepts and pricing options from the original lookbook, but never display outdated artwork.
{id:'mascot-stack',name:'Stacked Mascot',group:'Graphics',types:graphic,colors:all,full:true,pending:true,youthOnly:true},
{id:'girls',name:'Girls Player • #8',group:'Graphics',types:graphic,colors:all,full:true,pending:true},
{id:'boys',name:'Boys Player • #23',group:'Graphics',types:graphic,colors:all,full:true,pending:true},
{id:'orange',name:'The Orange Standard',group:'Graphics',types:graphic,colors:['Navy'],full:true,pending:true},
{id:'girl-ball',name:'Ball Like a Girl',group:'Graphics',types:['tee'],colors:['Black'],full:true,pending:true},
{id:'polka',name:'Polka Dot UBC',group:'Graphics',types:['tee','hoodie'],colors:['Navy'],full:true,pending:true},
{id:'camo',name:'Camouflage UBC',group:'Graphics',types:['tee','hoodie'],colors:['Navy'],full:true,pending:true},
{id:'shirsey',name:'Personalized Player Shirsey',group:'Personalized',types:graphic,colors:all,full:true,personalization:'shirsey',pending:true,description:'Player name and number layout — current UBC artwork approval needed.'},
{id:'roster',name:'Build Your Own Team Roster Tee',group:'Personalized',types:['tee'],colors:all,full:true,personalization:'roster',pending:true,description:'Team roster and approved artwork required before launch.'}
];
const assetName=(name,color)=>'UBC-'+name+'-'+color.replaceAll(' ','-')+'.webp';
function sizeOptions(d,g){return d.youthOnly?g.sizes.filter(s=>s.startsWith('Youth ')):g.sizes}
function artworkFor(d,color){
  if(d.pending)return {pending:true,label:'Updated artwork awaiting approval',image:null};
  if(pendingGearColors.includes(color))return {pending:true,label:'Royal Blue gear sign-off pending',image:null};
  if(d.id==='circle'){
    const variant=color==='Black'?'Blackout':color==='Gray'?'Heritage':'Primary';
    return {pending:false,label:variant+' badge',image:assetName('Badge',variant)};
  }
  if(d.id==='wordmark'){
    if(color==='Black'||color==='United Orange')return {pending:true,label:color==='Black'?'Blackout wordmark file required':'Orange blank wordmark contrast proof required',image:null};
    const variant=color==='Navy'?'Reversed':'Navy';
    return {pending:false,label:variant+' wordmark',image:assetName('Wordmark',variant)};
  }
  if(d.id==='block'){
    if(!['White','Navy','United Orange','Summitt Blue','Black'].includes(color))return {pending:true,label:'Block logo color proof required for '+color,image:null};
    return {pending:false,label:color+' block logo guide reference',image:assetName('Block-Logo',color)};
  }
  if(d.id==='mascot')return {pending:false,label:'Kobe · '+color+' kit',image:assetName('Kobe-Mascot',color)};
  return {pending:true,label:'Artwork approval required',image:null};
}
const shipping={enabled:true,pickup:true,region:'Contiguous US',packingOz:3,tiers:[{maxOz:15,price:10.95},{maxOz:32,price:15.95},{maxOz:48,price:19.95}],quoteAboveOz:48};
const sizesExtra={ '2XL':2,'3XL':5,'4XL':7,'5XL':7,'6XL':7 };
function compatible(d,g){return d.types.includes(g.type)&&sizeOptions(d,g).length>0&&d.colors.some(c=>g.colors.includes(c))}
function colorOptions(d,g){return d.colors.filter(c=>g.colors.includes(c))}
function placementOptions(d,g){if(!compatible(d,g))return [];if(g.type==='bottom')return ['Left leg'];if(g.type==='quarter')return ['Left chest'];if(g.type==='accessory')return ['Product front'];return [...(d.full?['Full front']:[]),...(d.left?['Left chest']:[])]}
function linePrice(g,size,personalization){let amount=g.price+(sizesExtra[size]||0);if(g.id==='backpack'){const p=personalization||{};amount+=p.name&&p.number?8:p.name?4:p.number?5:0}return amount}
function estimateShipping(lines,method){if(method==='pickup')return {price:0,weight:0,quote:false};if(!lines.length)return {price:0,weight:0,quote:false};let weight=shipping.packingOz,quote=false;for(const l of lines){const g=garments.find(x=>x.id===l.garment);if(!g||!Number.isInteger(l.quantity)||l.quantity<1)throw Error('Invalid item');weight+=(g.oz+(['2XL','3XL','4XL','5XL','6XL'].includes(l.size)?3:0))*l.quantity;quote=quote||g.quote}const tier=shipping.tiers.find(t=>weight<=t.maxOz);return {price:quote||!tier?null:tier.price,weight,quote:quote||!tier}}
return {identityColors,colors,pendingGearColors,paymentMethod,garments,designs,shipping,compatible,colorOptions,sizeOptions,artworkFor,placementOptions,linePrice,estimateShipping};
});
