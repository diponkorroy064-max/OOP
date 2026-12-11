// constructor inheritance
class Baba {
      constructor(nam1, nam2, car, flat, factory, land, bankBalance) {
            this.nam1 = nam1;
            this.nam2 = nam2;
            this.car = car;
            this.flat = flat;
            this.factory = factory;
            this.land = land;
            this.bankBalance = bankBalance;
      }
}

class Chele extends Baba {
      constructor(nam1, nam2, car, flat, factory, land, bankBalance, name1, name2, edu, age) {
            super(nam1, nam2, car, flat, factory, land, bankBalance);
            this.name1 = name1;
            this.name2 = name2;
            this.edu = edu;
            this.age = age;
      }

      introduce() {
            return `My name is ${this.name1} ${this.name2}. I am ${this.age} years old. I have completed ${this.edu}. My father is ${this.nam1} ${this.nam2}. I have a ${this.car} car and a ${this.flat}. I have a ${this.factory} and ${this.land}. My bank balance is ${this.bankBalance}.`;
      }
}

const babaObj = new Baba("Diponkor", "Roy", "Toyota", "House Dhanmondi", "Lather Factory in Gazipur", "200 acre in Dinajpur", "Ten Million");
const cheleObj = new Chele("Diponkor", "Roy", "Toyota", "House Dhanmondi", "Lather Factory in Gazipur", "200 acre in Dinajpur", "Ten Million", "Hablu", "Roy", "Post Graduate", 11);

// console.log(babaObj);
// console.log(cheleObj);
// console.log(cheleObj.introduce());
