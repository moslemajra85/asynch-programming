// const fs = require('fs')
//const fs = require("node:fs/promises");

// Synchrononous | blocking code
// console.log("start")

// let x = 1;
// x++;
// console.log(x);

// console.log("end");

// start 2 end

// Asynchronous code | non blocking code

// console.log("start");

// setTimeout(() => {
//   let x = 1;
//   x++;
//   console.log(x);
// }, 2000);

// console.log("end");

/** Asynchronous reading using callback  */
// fs.readFile("file1.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   const report = `This is a resume from file file1.txt: ${data.toUpperCase()}`;
//   console.log(report);
// });

// console.log("Hello Im' still working");

/** Reading file using promises */

// fs.readFile("file1.txt", "utf-8")
//   .then((response) => console.log(response))
//   .catch((err) => console.log(err));

// async function readMyFile(fileName) {
//   try {
//     const response = await fs.readFile(fileName, "utf-8");
//     console.log(response);
//   } catch (error) {
//     console.log(error);
//   }
// }

// readMyFile('file1.txt')

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
