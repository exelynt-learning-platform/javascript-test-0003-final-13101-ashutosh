// This assessment evaluates the candidate’s understanding of conditional logic and alternating number patterns using JavaScript nested loops.

// Program

// Write a JavaScript program to print the following pattern:

// 1
// 0 1
// 1 0 1
// 0 1 0 1
// 1 0 1 0 1
// 0 1 0 1 0 1


let rows = 6;

for (let i = 1; i <= rows; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        if ((i + j) % 2 === 0) {
            pattern += "1 ";
        } else {
            pattern += "0 ";
        }
    }

    console.log(pattern);
}

// 
// Alternative logic 
// for (let i = 1; i <= 6; i++) {
//     let pattern = "";
//     let num = i % 2;

//     for (let j = 1; j <= i; j++) {
//         pattern += num;
//         num = num === 1 ? 0  : 1;
//     }
//     console.log(pattern);
// }

