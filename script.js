const items=[{n:'Veg Momos',p:80,q:0},{n:'Paneer Momos',p:120,q:0},{n:'Chicken Momos',p:140,q:0}];
const menu=document.getElementById('menu');
function draw(){menu.innerHTML='';items.forEach((i,x)=>{menu.innerHTML+=`<div class='card'><h3>${i.n}</h3><p>₹${i.p}</p><button onclick='chg(${x},-1)'>-</button> ${i.q} <button onclick='chg(${x},1)'>+</button></div>`})}
function chg(i,d){items[i].q=Math.max(0,items[i].q+d);draw()}
draw();
function order(){
let msg='🍜 *YumRush Food Order*%0A%0A';let total=0;
items.forEach(i=>{if(i.q){let t=i.q*i.p;total+=t;msg+=`${i.n} x${i.q} = ₹${t}%0A`}});
msg+=`%0AFood Total: ₹${total}%0ADelivery: Please confirm based on my location%0A`;
msg+=`Name: ${name.value}%0APhone: ${phone.value}%0AAddress: ${address.value}`;
window.open('https://wa.me/919136535275?text='+msg,'_blank');
}
