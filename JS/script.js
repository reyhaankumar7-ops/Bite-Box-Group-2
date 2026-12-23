// let customerName = prompt("What is Your name: ")
// alert("Welcome"+customerName+ "to the Bitebox")

// let customerName = prompt("What is Your name: ");
// alert("Welcome " + customerName + " to the Bitebox");

// let


// const menu = prompt("What would you like to order? (Pizza, Burger, Salad)"

// );

// alert("Great! Let's explore the BiteboX menu") ;




// switch (menu) {
//     case "1.":
//         alert("1. Paneer Pizza-430" + "\n" + "2. farmhouse-350" + "\n" + "3.Burger-250");
//             break;
// case "2":
//     alert("2.");
//         break;
// case "3":
//     alert("Paneer Tikka-350" + "\n" + "2. masala veg-300" + "\n" + "3. veg thali-400");
//         break;

//         case "4":
//             alert("4. veg biryani-350" + "\n" + "2. veg pulao-300" + "\n" + "3. veg fried rice-400");
//             break;  
    
//         }

//         for(let i = 1; i <=3; i++) {
//             let foodItem = prompt("Enger the food item:");
//             let quantity = prompt("Enter the quantity:");
//             console.log("FoodItem: " + foodItem + ", Quantity: " + quantity);
//         }


// Card js

function addToCart(button) {
  let card = button.closest(".menu-card");

//   Getting food details from card

let name = card.querySelector("h3").innerText;
let price = Number(card.getElementByClassName(".price").innerText);
let image = card.querySelector("img").getAttribute("src");
let para = card.querySelector("p").innerText;

// Getting existing cart from localstorage

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
for(let i = 0; i<=cart.length; i++){
if(cart[i].name === name){
exsiting = cart[i];
break;
}
    if(existing){
        existing.quantity++;
    }else{
        // new object
        let foodItem = {
            name: name,
            price: price,
            image :image,
            description: para,
            quantity: 1
        }
cart.push(foodItem);
    }
let cartString = JSON.stringify(cart);
    localStorage.setItem("cart", cartString);
    alert("Product added to cart");
}
}

function displayCart(){
    let cart = JSON.parse(localStorage.getItem(cart)) ||  [];
    let cardContainer = document.querySelector(".cards");
    cardContainer.innerHTML = "";
let subtotal = 0;

if(cart.length === 0){
    cardContainer.innerHTML = "<h3> Your Cart is Empty </h3>"
}else{
    for(let i = 0; i<cart.lengt; i++){
        subtotal += cart[i].price * cart[i].quantity++;

        let card = document.createElement("article");
        card.className = "menu-card";
        card.innerHTML = `
        <img src="${cart[i].image}" alt="${cart[i].image}" height = "300"
        <h2>${cart[i].name}</h2>
        <p>${cart[i].description}</p>
        <p>${cart[i].price}</p>
        <p>Quantity: &{cart[i].quantity}</p>
        <p>Total: ${cart[i].price * cart[i].quantity}</p>
        <button onclick = "removeItem(${cart[i].name})">Remove</button>;


        cardContainer.appendChild(card);
    }
    
      }
    

    }
      function displayCart(){

    }
if(cart.length > 0){
if(subtotal <= 299){
delivery = 40;
}else{
    delivery = 0;
    }
