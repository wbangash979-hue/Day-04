// ### Activity 1: For Loop

// #### Task 1: Print Numbers from 1 to 10
// **Description**: I learned how to use a `for` loop to print numbers sequentially from 1 to 10.

for (let i = 1; i <= 10; i++) {
    console.log(`i = ${i}`);
}



// #### Task 2: Print Multiplication Table of 5
// **Description**: I practiced using a `for` loop to print the multiplication table of 5, reinforcing how loops can simplify repetitive tasks.

for (let i = 1; i <= 10; i++) {
    console.log(`${5} * ${i} = ${5 * i}`);
}






// _____________________________________________________________________________


// ### Activity 2: While Loop

// #### Task 3: Calculate Sum of Numbers from 1 to 10
// **Description**: I utilized a `while` loop to calculate the sum of numbers from 1 to 10, understanding how to maintain a running total within a loop.


let num = 1;
let sum = 0
while (num <= 10) {
    sum = sum + num;
    num++
    console.log(`Sum = ${sum}`);

}



// #### Task 4: Print Numbers from 10 to 1
// **Description**: I implemented a `while` loop to print numbers in reverse order from 10 to 1, demonstrating the flexibility of loop conditions.

let number = 10
while (number >= 1) {
    console.log(number);
    number--

}






// __________________________________________________________________________________



// ### Activity 3: Do...While Loop

// #### Task 5: Print Numbers from 1 to 5
// **Description**: I used a `do...while` loop to print numbers from 1 to 5, learning how this loop guarantees at least one execution of the loop body.

let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 5);



// #### Task 6: Calculate Factorial of a Number
// **Description**: I applied a `do...while` loop to calculate the factorial of a given number, practicing iterative multiplication.



let numberrr = 5;
let fact = 1;
let j = 1;

do {
    fact = fact * j
    j++
} while (j <= numberrr);
console.log(fact);







// _____________________________________________________________________________



// ### Activity 4: Nested Loops

// #### Task 7: Print a Pattern Using Nested For Loops
// **Description**: I explored nested `for` loops to print a pattern of stars, enhancing my understanding of multi-level iteration.


for(let i = 0; i <= 10 ;i++) {
    pattren = "";
    for(let j = 0; j <= i; j++) {
        pattren = pattren + "*"
    }
    console.log(pattren);
    
}






// ________________________________________________________________________________


// ### Activity 5: Loop Control Statements

// #### Task 8: Skip Number 5 Using Continue
// **Description**: I learned to use the `continue` statement to skip specific iterations within a loop, in this case, skipping the number 5.


for(let num = 0 ; num <= 10 ; num++) {
    if (num === 5) {
        continue
    }
    console.log(num);
    
}


// #### Task 9: Stop Loop at Number 7 Using Break
// **Description**: I practiced using the `break` statement to exit a loop prematurely when encountering the number 7.

for(let i = 1 ; i <= 10 ; i++) {
    if (i === 7) {
        break
    }
    console.log(i);
    
}


// ___________________________________________________________________________________