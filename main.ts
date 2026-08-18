// TOPIC : INTERFACES
interface Person{
    username : string,
    age : number,
}

function printUserdetails(user:Person){
    return `${user.username} is ${user.age}years old.`;
}
console.log(printUserdetails({username : "Anzil", age : 16}));

