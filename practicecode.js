const employee = [
    { id: 1, name: "Abhijit Varma", age: 28, department: "IT", salary: "7lpa", city: "Banglore" },
    { id: 2, name: "Ashish jadhav", age: 30, department: "Fianance", salary: "6lpa", city: "Pune" },
    { id: 3, name: "Suresh bhosale", age: 25, department: "Tester", salary: "9lpa", city: "Amravati" },
    { id: 4, name: "Sneha shinde", age: 26, department: "Business", salary: "20lpa", city: "Hyderabad" },
    { id: 5, name: "Divya Talwade", age: 23, department: "Fianance", salary: "20lpa", city: "Pune" },
    { id: 6, name: "Rani Deshmukh", age: 23, department: "IT", salary: "9lpa", city: "Nagpur" },
];

//1. Get list of all employee names only.

console.log(" List of all employee names: ");
for (const emp of employee) {
    console.log(emp.name);
}

//2. Get array of employee names with their department.

console.log("Array of employee names with their department");

const nameDepartment = employee.map(
    (emp) => `${emp.name} : ${emp.department}`
);
console.log(nameDepartment);

//3. Print all employee whose age is above 26.

console.log("All employee whose age is above 26:");

const filterAsPerAge = employee.filter((emp) => emp.age > 26);
console.log(filterAsPerAge);

//4. Print all employee who belong to pune city.

// console.log("\All employee who belong to pune city:");

// for (const emp of employee) {
//     if (emp.city === "Pune")
//         console.log(emp.name);

// }

//OR

console.log("Employee who belong to pune city: ");

const filterAsPerCity = employee.filter((emp) => emp.city === "Pune");
console.log(filterAsPerCity);








