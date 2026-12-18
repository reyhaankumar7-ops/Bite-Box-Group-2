// alert("Welcome to bitebox");

// alert(varFullName = "Welcome to bitebox Prasad");

// let name = prompt("What is your name?")
// alert("Welcome " + name + " to the BiteBox!")

let  restairantName = "BiteBox";
alert("Welcome to " + restairantName + "!");

let customerName = prompt("What is your name?");

alert("Hello "+customerName+" \n\n welcome to bitebox");

let exploreMenu = confirm("Would you like to explore our menu ?");

const menu = prompt(
    "1. pizza \n 2.burger \n 3.veg \n 4.non-veg"
);

switch(menu){
    case "1":
        alert("1. Paneer Pizza -430 \n 2.Farmhouse Piza -200\n 3.marger 240");
        break;
    
    case"2":
        alert("1.Burger patty 200 \n 2. Aloo Tikki 200 \n 3. burgre 200");
        break;

    case "3":
        alert("1.Paneer tikka - 200 \n 2.Masala veg 200 \n 3.Veg Thali 100");
        break;

    case "4":
        alert("1.Chicen thali 200 \n 2.Chickne biryani 300 \n 3.Mutton 500");
        break;
    default:
        alert("Please enter vallid items");
}

for (let i = "1"; i<=3; i++){
    let foodItem = prompt("Enter food item :");
    let quantity = prompt("Enter your Quantity :");
    console.log(foodItem+"."+quantity);
}


// function addToCart(button){
//     let card = button.closest(".card");

//     let name = card.querySelector("h3").innerText;
//     let price = number (card.querySelector(".price").innerText);
//     let image = card.querySelector("img").getAttribute("src");
//     let description = card.querySelector("p").innerText;



//     let cart = JSON.parse(localStorage.getItem("cart")) || [];

//     let existingItem;
    
//     for (let i = 0; i < cart.length; i++) {
//         if (cart [i] && cart[i].name === card.name) {
//             existingItem = cart[i];
//             break;
//         }

//         if (existingItem) {
//             existingItem.quantity ++;
//         }else {
//             let foodItem = {
//                 name: card.name,
//                 price: card.price,
//                 image: card.image,
//                 description: card.description,
//                 quantity: 1
//             };
//             cart.push(foodItem);
//         }


//         localStorage.setItem("cart", JSON.stringify(cart));
//         alert("Item added to cart!");

    
// }

function addToCart(button) {
    let card = button.closest(".Card");
    console.log(card);
}