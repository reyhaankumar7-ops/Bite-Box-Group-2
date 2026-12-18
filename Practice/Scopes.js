// // function primeNumber(a){
// //     console.log(a);
// // }

// // primeNumber(a);

// let num = 1234;
// let copy = num;
// let reverse = 0;

// while(num>0){
//     let lastDigit = num%10;

//     reverse = reverse * 10 + lastDigit;

//     num = Math.floor(num/10);
// }
// console.log(reverse);



// // ......


// let num2 = 23;
// let prime = 0;
// c



// function EmripOrNot(num){

//     let prime = primeOrNot(num);
//     if(prime === true){

//         let 
// }



// 1 armstron number 
// 153
// 1+125+27=153

// 2 spy number
// 1124
// 1*1*2*4=8
// 1+1+2+4=8

// neon number
// 9
// 81
// 8+1=9




// Armstrong Number

let num = 225;
let armstrong = num;
let sum = 0;

// Count the number of digits
let digits = num.toString().length;

// Calculate Armstrong sum
while (armstrong > 0) {
    let digit = armstrong % 10;
    sum += digit ** digits;
    armstrong = Math.floor(armstrong / 10);
}

// Check Armstrong number
if (sum === num) {
    console.log(num + " is an Armstrong number");
} else {
    console.log(num + " is not an Armstrong number");
}




// Spy number


let num2 = 1124;
let spy = num2;
let sum2 = 0;
let product = 1;

while (spy > 0) {
    let digit = spy % 10;
    sum2 += digit;
    product *= digit;
    spy = Math.floor(spy / 10);
}

if (sum2 === product) {
    console.log(num2 + " is a Spy number");
} else {
    console.log(num2 + " is not a Spy number");
}

// Neon Number

let num3 = 9;
let square = num3 * num3;
let Sum = 0;

while (square > 0) {
    let digit = square % 10;
    Sum = Sum + digit;
    square = Math.floor(square / 10);
}

if (Sum === num3) {
    console.log(num3 + " is a Neon Number");
} else {
    console.log(num3 + " is not a Neon Number");
}

