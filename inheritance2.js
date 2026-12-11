class Baba {
      // JS নিজেই constructor() {} ধরে নেয়
      name = "Diponkor";
}

class Chele extends Baba {
      constructor(name1, name2, edu, age, car) {
            super(); // বাবার constructor কল করা বাধ্যতামূলক
            this.name1 = name1;
            this.name2 = name2;
            this.edu = edu;
            this.age = age;
            this.car = car;
      }

      introduce() {
            return `My name is ${this.name1} ${this.name2}. I am ${this.age} years old. I have completed ${this.edu}. My car is ${this.car}. My father's name is ${this.name ?? "unknown"}.`;
      }
}

const cheleObj = new Chele("Sona", "Babu", "Post Graduate", 66, "Toyota");
console.log(cheleObj.introduce());
