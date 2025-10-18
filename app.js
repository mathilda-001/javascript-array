//question 1
let scores =[45, 78,89, 56,90,67];
//find the highest  score
let highestScore = Math.max (...scores);
console.log(`highestScore: ${highestScore}`);


//find the lowest score
let lowestScore = Math.min (...scores);
console.log(`lowestScores: ${lowestScore}`);

//find the number of student

let numberOfStudent = scores.length;
console.log(`numberOfStudent: ${numberOfStudent}`);



//question 2

// const cart =[2500, 1200,3000, 1500,];

//add new cart
let addNewPrice = 4000;
cart.push(addNewPrice);
console.log("cart",cart);

//remove the last item
let removeLastCart= cart.pop();
console.log("cart", cart);


//remove the first item
let removeFirstCart =cart.shift();
console.log("cart", cart);


//add an item at the beginging
let addNewCart= cart.unshift(2000);
console.log("addNewCart", addNewCart);
console.log("cart", cart)




//question 3

let student = ["Aisha","John","Michael","Fatima"];
//add student
let addStudent =student.push("David");
console.log("addStudent", student);

//remove john

let removejohn = student.splice(1, 2);
console.log("removejohn", student);

//check fatima if shes in class
const students = ["Aisha", "John", "Michael", "Fatima","David"];
let checkIfFatimaIsInClass = students.includes("Fatima");
console.log("students", students)
console.log("checkIfFatimaIsInClass", checkIfFatimaIsInClass)


//Question 4
const prices =[500, 1200,300, 1500]

//sort the prices from low to high

prices.sort ((a, b) => a-b)
console.log("prices", prices)

//price reverse
prices.reverse()
console.log("prices", prices)

//get only the first 2 cheapest prices
const sortedPrices =[500, 1200,300,1500].sort((a,b) =>a-b );
let cheapestTwoPrices = sortedPrices.slice(0, 2);
console.log("cheapestTwoPrices", cheapestTwoPrices);


//question 5
let transactions = [2000, -500, 3000, -1000, 500];

console.log(" Transactions:", transactions);

// 1. Remove the last transaction
transactions.pop();
console.log(" transaction:", transactions);

// 2. Add a new transaction  +1500
transactions.push(1500);
console.log(" transaction:", transactions);

// 3. Check if a transaction of -500 exists
if (transactions.includes(-500)) {
    console.log("Transaction of -500 exists");
} else {
    console.log("Transaction of -500 does not exist ")
  }



  //question 6


let books = ["Harry Potter", "The Alchemist", "Atomic Habits", "Rich Dad Poor Dad"];

//check if alchemist is included
let checkIfTheAlchemistIsIncluded = books.includes("The Alchemist");
let checkIfFGladysIsIcluded = books.includes("Gladys")
console.log("checkIfTheAlchemistIsIncluded", checkIfTheAlchemistIsIncluded)
console.log("checkIfFGladysIsIcluded", checkIfFGladysIsIcluded)

//add "think and grow"
books.push("Think and Grow Rich")
console.log("Think and Grow Rich", books)

//remove harry potter
const removeFirstbooks = books.shift()
console.log("removeFirstbooks", books)



//question 7

let results = ["Pass", "Fail", "Pass", "Pass", "Fail", "Pass"];

// 1. Reverse the results
let reversedResults = results.slice().reverse();
console.log("Reversed:", reversedResults);

// 2. Join results into a single string
let resultsString = results.join(", ");
console.log("Joined String:", resultsString);

// 3. Split the string back into an array
let splitResults = resultsString.split(", ");
console.log("Split Back:", splitResults);