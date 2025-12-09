 //------------- VAR, LET, CONST ----------------
var a = 10;
var a = 20; // var allows redeclaration

let b = 10;
b = 20;  // allowed (reassign OK)

const c = 10; // constant

// ---------------- DATA TYPES ----------------
var p = 20;            // number
var q = "Hello";       // string
var bool = true;       // boolean
var r;                 // undefined
var s = null;          // null

// ---------------- ARRAY ----------------
var arr = [1, 2, 3, 4, 5];
console.log(arr);

// ---------------- OBJECT ----------------
var object = {
    name: "Nethra",
    age: 19
};
console.log(object);

// ---------------- ARITHMETIC OPERATORS ----------------
var a1 = 10;
var b1 = 20;

console.log(a1 + b1);
console.log(a1 - b1);
console.log(a1 * b1);
console.log(a1 / b1);
console.log(a1 % b1);

// ---------------- RELATIONAL OPERATORS ----------------
console.log(a1 > b1);
console.log(a1 < b1);
console.log(a1 <= b1);
console.log(a1 >= b1);
console.log(a1 != b1);
console.log(a1 == b1);
console.log(a1 !== b1);
console.log(a1 === b1);

// ---------------- ASSIGNMENT OPERATORS (a1) ----------------
console.log(a1);
a1 += 10;
console.log(a1);
a1 *= 2;
console.log(a1);
a1 /= 2;
console.log(a1);
a1 %= 2;
console.log(a1);

// ---------------- ASSIGNMENT OPERATORS (a) ----------------
console.log(a);
a += 10;
console.log(a);
a -= 10;
console.log(a);
a *= 2;
console.log(a);
a /= 2;
console.log(a);
a %= 2;
console.log(a);

// ---------------- LOGICAL OPERATORS ----------------
console.log(a && b);
console.log(a || b);
console.log(!a);
console.log(!b);

// ---------------- FOR LOOP ----------------
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// ---------------- WHILE LOOP ----------------
a1 = 0;
while (a1 !== 5) {
    a1++;
    console.log("a1 value:", a1);
}
console.log("Final a1:", a1);

// ---------------- DO-WHILE LOOP ----------------
do {
    console.log("Running do-while once:", a1);
} while (a1 == 1);

// ---------------- IF-ELSE ----------------
if (a % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
}

// ---------------- SWITCH CASE ----------------
var day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}

// ---------------- TERNARY OPERATOR ----------------
a = 10;
var result = (a % 2 === 0) ? "even" : "odd";
console.log(result);

// ---------------- DATA TYPE CHECK ----------------
var big = 9007199254740991;
var sym = Symbol("li");

console.log(typeof a);
console.log(typeof result);
console.log(typeof q);
console.log(typeof p);
console.log(typeof bool);
console.log(typeof r);
console.log(typeof s);
console.log(typeof big);
console.log(typeof sym);

// ---------------- ARROW FUNCTION ----------------
var add = (x, y) => x + y;
console.log(add(5, 10));

// ---------------- SPREAD OPERATOR ----------------
const arr1 = [1, 2, 3, 4, 5];
const arr2 = [...arr1, 20, 10];
console.log(arr1);
console.log(arr2);

// ---------------- DESTRUCTURING OBJECT ----------------
const { name, age, mark } = {
    name: "Nethra",
    age: 19,
    mark: 95
};
console.log(name, age, mark);

// ---------------- for...in (index) ----------------
var arr = [10, 20, 30, 40, 50];
for (let i in arr) {
    console.log(i);
}

// ---------------- for...of (value) ----------------
for (let j of arr) {
    console.log(j);
}

// ---------------- forEach LOOP ----------------
arr.forEach((value, index) => {
    console.log(value, index);
});

// ---------------- CLASS ----------------
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    display() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}
var person1 = new Person("Nethra", 19);
person1.display();

// ---------------- PRIME NUMBER CHECK (FIXED) ----------------
function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
console.log("Prime 11:", isPrime(11));
console.log("Prime 12:", isPrime(12));

// ---------------- PALINDROME CHECK ----------------
function isPalindrome(str) {
    const len = str.length;
    for (let i = 0; i < len / 2; i++) {
        if (str[i] !== str[len - 1 - i]) {
            return false;
        }
    }
    return true;
}
console.log("Palindrome 'madam':", isPalindrome("madam"));
console.log("Palindrome 'hello':", isPalindrome("hello"));

// ---------------- VAR SCOPE ----------------
var a2 = 10;
if (true) {
    var b2 = 20;
    console.log(a2);
}
console.log(a2, b2);

// ---------------- HOISTING ----------------
console.log(x); 
var x = 5;

function addTwo() {
    console.log(10 + 20);
}
addTwo();

// ---------------- OBJECT for...in ----------------
var obj = {
    name: "John",
    age: 30,
    city: "New York"
};

for (let i in obj) {
    console.log(i, obj[i]);
}
//callback function example
var demo=()=>{
    console.log("This is a callback function");
}
var main=(callback)=>{
    console.log("Inside main function");
    callback();
}
main(demo);
//or
var add=(x,y,callback)=>{
    let sum=x+y;    
    callback(sum);
}
add(10,20,(result)=>{
    console.log("Sum is:",result);
});
//SetTimeout example
console.log("Start");
setTimeout(()=>{
    console.log("Inside setTimeout after 2 seconds");
},2000);
Demo();
//template literals
var age=24;
var str=`My age is ${age} years`;
console.log(str);
