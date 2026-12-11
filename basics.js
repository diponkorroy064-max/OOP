class person {
      constructor(first_name, last_name, age, city, isBan, edu, village) {
            this.first_name = first_name;
            this.last_name = last_name;
            this.age = age;
            this.city = city;
            this.isBan = isBan;
            this.edu = edu;
            this.village = village;
      }
}

const person1 = new person("Dip", "Roy", 80, "Dhaka", true, "Graduate", "Alokjhari");
const person2 = new person("Diponkor", "Roy", 18, "Barishal", true, "Post-Graduate", "Dangapara");
const person3 = new person("Babul", "Islam", 30, "Rangpur", false, "Post-Graduate", "Alokjhari");
const person4 = new person("Mohon", "Babu", 40, "Feni", true, "Post-Graduate", "Manager Para");
const person5 = new person("Tarek", "Rahman", 20, "Dinajpur", false, "Post-Graduate", "Saodagar Para");

// console.log(person1, person2, person3, person4, person5);


// getter and setter
class product{
      set setPrice(price){
            this.price = price;
      }

      get getPrice(){
            return this.price;
      }
}
let product1 = new product();
product1.setPrice = 1000;
// console.log(product1);
// console.log(product1.getPrice);


// static method
class Student {
      edu = "Graduate";
      age = 20;
      static first_name = "Diponkor";
      static last_name = "Roy";
      static getFullName() {
            return `${this.first_name} ${this.last_name}`;
      }
}
const student = new Student();
// console.log(student.getFullName());
// console.log(student.age);

// console.log(Student.first_name);
// console.log(Student.last_name);
// console.log(student.getFullName());


// inheritance
class Father {
      nam1 = "Diponkor";
      nam2 = "Roy";
      car = "Toyota";
      flat = "House Dhanmondi";
      bankBalance = "Ten Million"
      factory = "Lather Factory in Gazipur";
      land = "200 acre in Dinajpur";
      addName() {
            return `${this.nam1} ${this.nam2}`;
      }
}

class Son extends Father {
      first_name = "Tarek";
      last_name = "Rahman";
      edu = "Post Graduate";
      age = 20;
      introduce() {
            return `My name is ${this.first_name} ${this.last_name}. I am ${this.age} years old. I have completed ${this.edu}. My father is ${super.addName()}. I have a ${this.car} car and a ${this.flat}. I have a ${this.factory} and ${this.land}. My bank balance is ${this.bankBalance}.`;
      }
}

const sonObj = new Son();
// console.log(sonObj);
// console.log(sonObj.introduce());

