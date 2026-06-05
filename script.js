console.log("Hello world");
var a = 10;
console.log(a)
var a=20;
console.log(a)
a=30;
console.log(a)
let num = 35;
console.log(num)
num=38;
console.log(num)
const pi = 3.14;
console.log(pi)
for(let i=0; i<5; i++){
    console.log(i);
}
let j = 0;
while(j<5){
    console.log(j);
    j++;
}
let k = 0;
do{
    console.log(k);
    k++;

}while(k<5)
    let age = 18;
    if (age <= 18){
        console.log("vote")
    }else{
        console.log("note vote")
    }
    let marks =85;
    if(marks >= 90){
        console.log("grade A")
    }else if (marks >= 80){
        console.log("grade B")

    }
    let day = 3;
    switch(day){
        case 1:
        console.log("Monday");
        break;
       case 2:
        console.log("tuesday");
        break;
        case 3:
             console.log("wednesday");
             break;
         case 4:
        console.log("Thursday");
        break;
        case 5:
        console.log("Friday");
        break;
        case 6:
        console.log("saturday");
        break;
        case 7:
        console.log("sunday");
        break;
        default:
        console.log("invaid day");   
    }
 let employee = {
    name: "Arun",
    salary: 30000,
    bonus: 5000
};

// Addition (Salary + Bonus)
let totalSalary = employee.salary + employee.bonus;
console.log("Total Salary:", totalSalary);

// Subtraction (tax example)
let tax = 2000;
let afterTax = totalSalary - tax;
console.log("After Tax Salary:", afterTax);

// Multiplication (example: yearly salary)
let yearlySalary = employee.salary * 12;
console.log("Yearly Salary:", yearlySalary);

// Division (split salary example)
let perMonth = yearlySalary / 12;
console.log("Per Month Salary:", perMonth);
console.log("Message loading...");

setTimeout(function() {
    console.log("Hello! This message comes after 2 seconds 👋");
}, 2000);
const intervalId = setInterval(() => {
    console.log("Running...");
}, 1000);

setTimeout(() => {
    clearInterval(intervalId);
    console.log("Stopped");
}, 5000);
let numbers = [1,2,3,4,5];
let squres= numbers.map(function(num){
    return num*num;
});
console.log(squres);
let evennumbers = numbers.filter(function(num){
    return num % 2 === 0;

});
console.log(evennumbers);
let sum = numbers.reduce(function(total,num){
    return total + num;

},0);
console.log(sum);
