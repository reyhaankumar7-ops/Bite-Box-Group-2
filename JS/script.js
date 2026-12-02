// let customerName = prompt("What is Your name: ")
// alert("Welcome"+customerName+ "to the Bitebox")

let customerName = prompt("What is Your name: ");
alert("Welcome " + customerName + " to the Bitebox");

let


const menu = prompt("What would you like to order? (Pizza, Burger, Salad)"

);

alert("Great! Let's explore the BiteboX menu") ;




switch (menu) {
    case "1.":
        alert("1. Paneer Pizza-430" + "\n" + "2. farmhouse-350" + "\n" + "3.Burger-250");
            break;
case "2":
    alert("2.");
        break;
case "3":
    alert("Paneer Tikka-350" + "\n" + "2. masala veg-300" + "\n" + "3. veg thali-400");
        break;

        case "4":
            alert("4. veg biryani-350" + "\n" + "2. veg pulao-300" + "\n" + "3. veg fried rice-400");
            break;  
    
        }

        for(let i = 1; i <=3; i++) {
            let foodItem = prompt("Enger the food item:");
            let quantity = prompt("Enter the quantity:");
            console.log("FoodItem: " + foodItem + ", Quantity: " + quantity);
        }