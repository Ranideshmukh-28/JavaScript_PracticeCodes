// console.log("--(for..in) objecct iteration as per key");

const names = { id: 101, name: "rani", age: 23 };
// console.log(student);

// console.log(student.id);
// console.log(student.name);
// console.log(student.age);

for (const key in names) {
    const element = names[key];
    console.log(element);

}

//how to declare function

function fun1() {
    console.log("inside the function");
}
fun1();

//how to call function

fun1();

console.log("======Function inputs====");

function addition(a, b) {
    console.log(a + b);

}

addition(12, 'Rani');


console.log("=====Function Return====");

function multiplication(a,b) {
console.log(a*b);
}

const res = multiplication(4,2);
console.log(res);


