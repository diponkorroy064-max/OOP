class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // introduce() {
  //   console.log(`My name is ${this.name} and I am ${this.age} years old.`);
  // }
}

const student1 = new Student("Rahim", 20);
// student1.introduce();



// constructor inheritance
class GrandFather {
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

class Father extends GrandFather {
  constructor(nam1, nam2) {
    this.nam1 = nam1;
    this.nam2 = nam2;
  }
  
}

class Son extends Father {
  constructor(nam1, nam2, car, flat, factory, land) {
    super(nam1, nam2, car, flat);
    this.factory = factory;
    this.land = land;
  }
}



// Public, Private, and Protected Access Modifiers
