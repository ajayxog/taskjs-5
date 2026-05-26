// Task 1
let frontEnd = ["HTML", "CSS"];
let backEnd = ["Node", "MongoDB"];
let mergedArr = [...frontEnd, ...backEnd];
console.log(mergedArr);

// Task 2
let original = [1, 2, 3];
let copy = [...original];
copy.push(4);
console.log(copy);
console.log(original); 

// Task 3
let student1 = { name: "Ajay B" };
let student2 = { role: "Developer" };
let mergedObj = { ...student1, ...student2 };
console.log(mergedObj);

// Task 4
function total(a, b, ...rest) {
    console.log(a);
    console.log(b);
    console.log(rest);
    console.log(rest.length);
}
total(1, 2, 3, 4, 5, 6, 7, 8);

// Task 5
let colors = ["red", "green", "blue", "yellow"];
let [c1, c2, c3, c4] = colors;
console.log(c3);

// Task 6
let data = [1, [2, [3, [4]]]];
let [n1, [n2, [n3, [n4]]]] = data;
console.log(n1, n2, n3, n4);

// Task 7
let mobile = { brand: "Samsung", price: 20000, color: "black" };
let { brand, price, color } = mobile;
console.log(brand, color);

// Task 8
let numbers = [1, 2, 3];
numbers.push(4, 5, 6);
numbers.pop();
console.log(numbers);

// Task 9
let fruits = ["banana", "orange"];
fruits.unshift("apple");
fruits.shift();
console.log(fruits);

// Task 10
let arr = [1, 2, 30, 40, 5, 6];
arr.splice(2, 2, 3, 4);
console.log(arr);

// Task 11
let a = [1, 2];
let b = [3, 4];
let combined = a.concat(b, 5, 6);
console.log(combined);

// Task 12
let marks = [10, 20, 30, 40, 50, 60];
let extracted = marks.slice(2, 5);
console.log(extracted);

// Task 13
let nest = [1, [2, [3, [4, [5]]]]];
console.log(nest.flat(Infinity));

// Task 14
let arrFill = [1, 2, 3, 4, 5];
arrFill.fill("done", -2);
console.log(arrFill);

// Task 15
let values = [10, 20, 30, 40];
console.log(values.includes(20));
console.log(values.includes(100));

// Task 16
let arrIdx = [1, 2, 3, 4, 3, 2];
console.log(arrIdx.indexOf(3));
console.log(arrIdx.indexOf(2));

// Task 17
console.log(arrIdx.lastIndexOf(3));
console.log(arrIdx.lastIndexOf(2));

// Task 18
let nums = [100, 2, 55, 1, 9];
console.log([...nums].sort()); 
console.log(nums.sort((x, y) => x - y));

// Task 19
let letters = ["a", "b", "c", "d"];
console.log(letters.reverse());

// Task 20
let students = ["Shreyas", "Ajay B", "Abhi"];
students.push("Murugadas");
students.pop(); 
students[0] = "Surya";
console.log(students.reverse());

// Task 21
let cart = ["Shoes", "Watch", "Phone"];
cart.push("Laptop");
cart.splice(cart.indexOf("Watch"), 1);
console.log(cart.includes("Phone"));
console.log(cart.length);

// Task 22
let employee = { name: "Ajay B", role: "Web Developer", salary: "5LPA" };
let { name: empName, role: empRole, salary: empSalary } = employee;
let empCopy = { ...employee };
empCopy.salary = "10LPA";
console.log(empCopy);
console.log(employee); 

// Task 23
function company(name, ...skills) {
    console.log(name);
    console.log(skills);
    console.log(skills.length);
}
company("Ajay B", "HTML", "CSS", "JS", "React");

// Task 24
let data24 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(data24.slice(0, 5));
console.log(data24.reverse());
console.log(data24.includes(7));
console.log(data24.indexOf(10));

// Task 25
let users = [
  { name: "Shreyas", role: "Developer" },
  { name: "Ajay B", role: "Designer" },
  { name: "Abhi", role: "Tester" }
];

users.push({ name: "Murugadas", role: "Manager" });
users.pop();

let extraUsers = [
  { name: "Surya", role: "HR" }
];

let allUsers = [...users, ...extraUsers];

for (let user of allUsers) {
  console.log(user.name);
}

console.log(allUsers.reverse());