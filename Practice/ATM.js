let userName = "Prasad";
let UserAccountNumber ="123456777";
let UserPinCode ="1334";
let balance = 10000;
let exit = true;


while(exit === true){
    let pin = prompt("Enter your Pin :");
    if(UserPinCode === pin){
        while(exit){
            let userChoice = prompt(
                "1.Deposite \n2.Withdraw \n3.Veiw Balance\n 4.Change Pin Code\n 5.exit"
            );

            switch(userChoice){
                case "1": 
                let amount = Number(prompt("Enter amount:"));
                balance = balance+amount;
                break;

                case "2":
                    let amountWithdraw = Number(prompt("Enter amount"));
                    if(amountWithdraw <=balance){
                    balance = balance-amountWithdraw;
                    alert("You Succesfully withraw amount" +amountWithdraw);
                    alert("Your current balance is :" +balance);
                    
                    }
                    else{
                        alert("insufficient funds..!");
                    }

                    case "3":
                        alert("Your balance is :"+balance);
                        break;
                    
                    case "4":
                        let currentPinCode = prompt("Enter your current pin:");
                        if(currentPinCode === UserPinCode){
                            let NewPincode = prompt("Enter New Pin:");
                            UserPinCode=NewPincode;
                            alert("pin code Change..");
                        }
                        else{
                            alert("we can't match your current Pin code");

                        }
                        break;
                    case "5":
                        exit=false;
                        break;
                    
                    default:
                        alert ("Enter correct choice..!");
            }
        }
    }
}
