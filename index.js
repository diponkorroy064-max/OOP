// Object literal---
let person = {
      first_name : "Diponkor",
      last_name: "Roy",
      age : 55,
      edu: "Graduation",
      isBan: true,
      getName: () => {
            return `My full name is ${person.first_name} ${person.last_name}`;
      }
}
// console.log(person.getName());
// console.log(person);


// By creating instance of object---
let student = new Object();
student.first_name = "Diponkor"
student.last_name = "Roy"
student.age = 77
student.isBan = true
student.city = "Dhaka"
student.getName = () => {
      return `My name is ${student.first_name} ${student.last_name}`;
}
// console.log(student);
// console.log(student.last_name);
// console.log(student.getName());


// By using object constructor---
function Player(first_name, last_name, age, edu, isBan) {
      this.first_name = first_name;
      this.last_name = last_name;
      this.age = age;
      this.edu = edu;
      this.isBan = isBan;
      this.getName = function () {
            return `My full name is ${this.first_name} ${this.last_name}`;
      };
}
let p1 = new Player("Diponkor", "Roy", 55, "Graduation", true);
// console.log(p1);

