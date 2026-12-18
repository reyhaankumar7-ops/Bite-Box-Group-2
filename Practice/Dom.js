console.log(Document);

let headers = Document.getElementsByTagName("h1");
console.log(headers);   

let heading1 = Document.getElementById("heading1");
heading1.innerHTML ="hello"


// Selction method
// getElementById
// geteElementByClassname
// getElementsByTagName
// querrySelector

function checkNumber(){
    let number = document.getElementById("number").value;
    let sum =0;
    while(number>9){
        SUM =0;
        while(number>0){
            let digit = number%10;
            sum = sum+digit;
            number = Math.floor(number/10);
        }
        number = sum;
        }

        if(number === 1){
            document.getElementById("result").innerHTML = "This is a strong number";
        } else {
            document.getElementById("result").innerHTML = "This is not a strong number";
        }

}
function checkPalindrome(){
    
    let number = document.getElementById("num").value;
    let original = number;
    let reverse = 0;

while (number > 0) {
    let digit = number % 10;
    reverse = reverse * 10 + digit;
    number = Math.floor(number / 10);
}

if (original === reverse) {
    document.getElementById("result").innerHTML = "This is a palindrome number";
} else {
    document.getElementById("result").innerHTML = "This is not a palindrome number";
}
}
