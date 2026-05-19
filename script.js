let total = 0;

function changeQty(btn,val){

let span=
btn.parentElement
.querySelector("span");

let qty=
parseInt(
span.innerText
);

qty += val;

if(qty<0){

qty=0;

}

span.innerText=qty;

}



function addOrder(name,price,btn){

let qty=
parseInt(

btn.parentElement
.querySelector("span")
.innerText

);

if(qty==0){

return;

}


let orders=
document.getElementById(
"orders"
);


if(
orders.querySelector(".empty")
){

orders.innerHTML="";

}


orders.innerHTML += `

<div class='line'>

<span>
${name} x${qty}
</span>

<span>
₱${price*qty}
</span>

</div>

`;


total += price*qty;


document
.getElementById(
"subtotal"
).innerText=
"₱"+total;


let vat=
parseFloat(
(total*.12).toFixed(2)
);


document
.getElementById(
"vat"
).innerText=
"₱"+vat.toFixed(2);


let final=
parseFloat(
(total+vat).toFixed(2)
);


document
.getElementById(
"total"
).innerText=
"₱"+final.toFixed(2);

}



function addMoney(amount){

let input=

document.getElementById(
"money"
);


input.value=

parseFloat(
input.value || 0
)+amount;


document
.getElementById(
"warningBox"
).style.display=
"none";

}



function clearMoney(){

document
.getElementById(
"money"
).value="";


document
.getElementById(
"warningBox"
).style.display=
"none";

}



function exactAmount(){

let final=

parseFloat(
(total*1.12).toFixed(2)
);


document
.getElementById(
"money"
).value=
final.toFixed(2);


document
.getElementById(
"warningBox"
).style.display=
"none";

}



function payNow(){

let warning=

document
.getElementById(
"warningBox"
);

warning.style.display=
"none";


let cash=

parseFloat(

document
.getElementById(
"money"
).value

);


if(isNaN(cash)){

warning.innerText=
"⚠ Enter cash amount";

warning.style.display=
"block";

return;

}


let final=

parseFloat(
(total*1.12).toFixed(2)
);


// FIXED FLOATING POINT ISSUE

if(cash + 0.01 < final){

warning.innerText=

`⚠ Insufficient amount.
Need ₱${final.toFixed(2)}`;

warning.style.display=
"block";

return;

}



document
.getElementById(
"receiptItems"
).innerHTML=

document
.getElementById(
"orders"
).innerHTML;



document
.getElementById(
"receiptDate"
).innerText=

new Date()
.toLocaleString();



document
.getElementById(
"rTotal"
).innerText=
"₱"+final.toFixed(2);



document
.getElementById(
"rCash"
).innerText=
"₱"+cash.toFixed(2);



document
.getElementById(
"rChange"
).innerText=
"₱"+
(cash-final)
.toFixed(2);



document
.getElementById(
"receiptModal"
).style.display=
"flex";

}



function closeReceipt(){

document
.getElementById(
"receiptModal"
).style.display=
"none";



document
.getElementById(
"orders"
).innerHTML=`

<div class="empty">

🍽️

<p>No items yet</p>

</div>

`;


total=0;


document
.getElementById(
"subtotal"
).innerText=
"₱0";


document
.getElementById(
"vat"
).innerText=
"₱0";


document
.getElementById(
"total"
).innerText=
"₱0";


document
.getElementById(
"money"
).value="";


document
.getElementById(
"warningBox"
).style.display=
"none";


let allQty=

document
.querySelectorAll(
".quantity span"
);


allQty.forEach(item=>{

item.innerText=0;

});

}