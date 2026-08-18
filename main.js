"use strict";
function printUserdetail(user) {
    return `${user.username} is ${user.age}years old.`;
}
console.log(printUserdetail({ username: "Anzil", age: 16 }));
