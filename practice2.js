// //1
// 20

// //2
// ReferenceError


// //3 
// function level1() {
//     let a = 1;

//     function level2() {
//         let b = 2;

//         function level3() {
//             let c = 3;

//             function level4() {
//                 let d = 4;

//                 console.log(a);
//                 console.log(b);
//                 console.log(c);
//                 console.log(d);
//             }

//             level4();
//         }

//         level3();
//     }

//     level2();
// }

// level1();

// //4
// function outer() {
//     let message = "Hello";

//     return function() {
//         console.log(message);
//     };
// }

// const result = outer();
// result();

// //5
// undefined

// //6 
// function grandParent() {
//     let name = "Ram";

//     function parent() {
//         function child() {
//             console.log(name);
//         }

//         child();
//     }

//     parent();
// }

// grandParent();

// //7
// Mohan

// //8 
// function one() {
//     let a = 10;

//     function two() {
//         let b = 20;

//         function three() {
//             let c = 30;

//             console.log(a);
//             console.log(b);
//             console.log(c);
//       }

//     three();
//     }

//     two();
// }

// one();

// //9 
// function parent() {
//     function child() {
//         let x = 10;
//     }

//     child();

//     console.log(x);
// }

// parent();

// //10
// function counter() {
//     let count = 0;

//     return {
//         increment() {
//             count++;
//             console.log(count);
//         }
//     };
// }

// const c = counter();
// c.increment();
// c.increment();

 //11

// function counter() {
//     let count = 0;

//     return function() {
//         count++;
//         console.log(count);
//     };
// }

// const c = counter();

// c();
// c();
// c();

// //12
// function reverseCounter() {
//     let count = 10;

//     return function() {
//         console.log(count--);
//     };
// }

// const rc = reverseCounter();

// rc();
// rc();
// rc();

// //13
// function bankAccount() {
//     let balance = 0;

//     return {
//         deposit(amount) {
//             balance += amount;
//         },

//         withdraw(amount) {
//             balance -= amount;
//         },

//         checkBalance() {
//             console.log(balance);
//         }
//     };
// }

// const account = bankAccount();

// account.deposit(5000);
// account.withdraw(1000);
// account.checkBalance();

// //14
// function createUser(username) {
//     return function() {
//         console.log(username);
//     };
// }

// const user = createUser("Prince");
// user();

// //15
// function loginTracker() {
//     let attempts = 0;

//     return function(success) {
//         if (success) {
//             console.log("Login Successful");
//             attempts = 0;
//         } else {
//             attempts++;

//             if (attempts >= 3) {
//                 console.log("Account Locked");
//             } else {
//                 console.log("Invalid Login");
//             }
//         }
//     };
// }

// const login = loginTracker();

// login(false);
// login(false);
// login(false);

// //16
// function secretPassword() {
//     let password = "12345";

//     return {
//         getPassword() {
//             return password;
//         }
//     };
// }

// const obj = secretPassword();

// console.log(obj.getPassword());

// //17
// function shoppingCart() {
//     let items = [];

//     return {
//         addItem(item) {
//             items.push(item);
//         },

//         removeItem(item) {
//             items = items.filter(i => i !== item);
//         },

//         showItems() {
//             console.log(items);
//         }
//     };
// }

// const cart = shoppingCart();

// cart.addItem("Laptop");
// cart.addItem("Mouse");
// cart.showItems();

// //18
// function votingMachine() {
//     let voters = {};

//     return function(name) {
//         if (voters[name]) {
//             console.log("Already Voted");
//         } else {
//             voters[name] = true;
//             console.log("Vote Recorded");
//         }
//     };
// }

// const vote = votingMachine();

// vote("Ram");
// vote("Ram");

// //19
// function executionCounter(fn) {
//     let count = 0;

//     return function() {
//         count++;
//         console.log("Executed:", count);

//         return fn();
//     };
// }

// function hello() {
//     console.log("Hello");
// }

// const result = executionCounter(hello);

// result();
// result();

// //20
// function expenseTracker() {
//     let total = 0;

//     return {
//         addExpense(amount) {
//             total += amount;
//         },

//         getTotal() {
//             return total;
//         }
//     };
// }

// const expense = expenseTracker();

// expense.addExpense(1000);
// expense.addExpense(500);

// console.log(expense.getTotal());

// //21
// (function() {
//     console.log("Welcome to JavaScript");
// })();

// //22

// (function(length, width) {
//     console.log("Area =", length * width);
// })(10, 5);

// //23
// (() => {
//     console.log("Arrow IIFE");
// })();

// //24
// const app = (function() {
//     let count = 0;

//     return {
//         increment() {
//             count++;
//             console.log(count);
//         }
//     };
// })();

// app.increment();
// app.increment();

// //25
// const counter = (function() {
//     let count = 0;

//     return {
//         increment() {
//             count++;
//             console.log(count);
//         },

//         decrement() {
//             count--;
//             console.log(count);
//         },

//         reset() {
//             count = 0;
//             console.log(count);
//         }
//     };
// })();

// counter.increment();
// counter.decrement();
// counter.reset();

// //26
// function calculate(a, b, operation) {
//     return operation(a, b);
// }

// const add = (a, b) => a + b;
// const subtract = (a, b) => a - b;
// const multiply = (a, b) => a * b;
// const divide = (a, b) => a / b;

// console.log(calculate(10, 5, add));
// console.log(calculate(10, 5, subtract));
// console.log(calculate(10, 5, multiply));
// console.log(calculate(10, 5, divide));

// //27
// function repeat(times, fn) {
//     for (let i = 0; i < times; i++) {
//         fn();
//     }
// }

// function sayHello() {
//     console.log("Hello");
// }

// repeat(5, sayHello);

// //28
// function logger(fn) {
//     return function() {
//         console.log("[INFO]");
//         fn();
//     };
// }

// const login = logger(() => {
//     console.log("User Logged In");
// });

// login();

// //29
// function timer(fn) {
//     return function() {
//         const start = Date.now();

//         fn();

//         const end = Date.now();

//         console.log("Execution Time:", end - start, "ms");
//     };
// }

// const task = timer(() => {
//     for (let i = 0; i < 1000000; i++) {}
// });

// task();

// //30
// function countCalls(fn) {
//     let count = 0;

//     return function() {
//         count++;
//         console.log("Calls:", count);

//         return fn();
//     };
// }

// const greet = countCalls(() => console.log("Hello"));

// greet();
// greet();

// //31
// const users = [
//     { name: "Ram", age: 25 },
//     { name: "Mohan", age: 30 },
//     { name: "Amit", age: 22 }
// ];

// const names = users.map(user => user.name);

// console.log(names);

// //32
// const arr = [1, 2, 3, 4, 5];

// const square = arr.map(num => num * num);

// console.log(square);

// //33
// const products = [
//     { name: "Laptop" },
//     { name: "Mouse" },
//     { name: "Keyboard" }
// ];

// const names = products.map(product => product.name);

// console.log(names);

// //34
// const arr = [1, 2, 3, 4, 5, 6];

// const even = arr.filter(num => num % 2 === 0);

// console.log(even);

// //35
// const users = [
//     { name: "Ram", age: 25 },
//     { name: "Mohan", age: 30 },
//     { name: "Amit", age: 22 }
// ];

// const result = users.filter(user => user.age > 25);

// console.log(result);

// //36
// const products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mouse", price: 500 },
//     { name: "Keyboard", price: 1500 }
// ];

// const expensive = products.filter(product => product.price > 1000);

// console.log(expensive);

// //37
// const arr = [10, 20, 30, 40];

// const sum = arr.reduce((acc, curr) => acc + curr, 0);

// console.log(sum);

// //38
// const arr = [5, 12, 3, 45, 2];

// const max = arr.reduce((acc, curr) => {
//     return curr > acc ? curr : acc;
// });

// console.log(max);

// //39
// const arr = ["JavaScript", "React", "Node"];

// const total = arr.reduce((acc, str) => {
//     return acc + str.length;
// }, 0);

// console.log(total);


//40 
// const orders = [
//     {
//         id: 1,
//         amount: 5000,
//         status: "completed"
//     },
//     {
//         id: 2,
//         amount: 2000,
//         status: "pending"
//     },
//     {
//         id: 3,
//         amount: 7000,
//         status: "completed"
//     },
//     {
//         id: 4,
//         amount: 1000,
//         status: "completed"
//     }
// ];

// // 1. Completed Orders
// const completedOrders = orders.filter(
//     order => order.status === "completed"
// );

// // 2. Total Revenue
// const totalRevenue = completedOrders.reduce(
//     (acc, order) => acc + order.amount,
//     0
// );

// // 3. Average Revenue
// const averageRevenue =
//     totalRevenue / completedOrders.length;

// // 4. Highest Order Amount
// const highestOrder = completedOrders.reduce(
//     (max, order) =>
//         order.amount > max ? order.amount : max,
//     0
// );

// // 5. Array of Order IDs
// const orderIds = completedOrders.map(
//     order => order.id
// );

// console.log("Completed Orders:", completedOrders);
// console.log("Total Revenue:", totalRevenue);
// console.log("Average Revenue:", averageRevenue);
// console.log("Highest Order Amount:", highestOrder);
// console.log("Order IDs:", orderIds);