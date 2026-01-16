import {products} from './products.js';
import {cart} from './cart.js'; 
import { deliveryOptions } from './deliveryOptions.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
// console.log(deliveryOptions);
console.log(dayjs().format('MMMM D, YYYY'));

let displayData = document.createElement('div');
document.body.appendChild(displayData); 
renderCheckout();
function renderCheckout() {
  displayData.innerHTML = ''; 
  let totalAmount = 0;
  let html = ""
  cart.forEach((cartItems)=>{
    let matchedProduct;
    products.forEach((product)=>{
      
      if(product.id === cartItems.id){
        matchedProduct = product;
      } 
      }) 
      if(matchedProduct){
        html += cartProdctsHtml(matchedProduct, cartItems)
      }
    displayData.innerHTML = html;
    
  })   }  

  function cartProdctsHtml(matchedProduct, cartItems){
    return `<h2>Product: ${matchedProduct.name} | Price: $${(matchedProduct.price/100).toFixed(2)} | Quantity: ${cartItems.quantity} | Subtotal: $${((matchedProduct.price * cartItems.quantity)/100).toFixed(2)}
    </h2>
    <div>${deliveryOptionsHtml(matchedProduct)}</div>`
  } 

  function deliveryOptionsHtml(matchedProduct){
    let html = '';
    deliveryOptions.forEach((deliveryOption)=>{
      let deliveryTime = deliveryOption.days
      let name = deliveryOption.name;
      let cost = deliveryOption.cost; 

      let today = dayjs(); 
      let deliveryDate = today.add(deliveryTime, 'days').format('MMMM D, YYYY');
      html += `<p>Delivery Option: ${name} | Cost: $${cost.toFixed(2)} | Delivery Date: ${deliveryDate}</p>
      <button>Select ${name}</button>
      <input type = "radio" name = "delivery-option-${matchedProduct.id}" value = "${name}">`
    })
    return html;
  }