/*
৩. ES6 Class, Constructor Default ও super() আচরণ
একটি Vehicle বেস ক্লাস (brand, year) এবং একটি Car সাবক্লাস (doors) বানাও।

এমনভাবে ডিজাইন করো যাতে new Car("Toyota", 2024, 4) যেমন কাজ করবে, তেমনি আর্গুমেন্ট ছাড়া new Car() কল করলেও default values ("Unknown", 2026, 4) দিয়ে অবজেক্ট তৈরি হয়।

সাবক্লাসের constructor-এ super(...) কল করার আগে this অ্যাক্সেস করলে কী ঘটে তা নিজে টেস্ট করে দেখো এবং সঠিক অর্ডারে কোড সাজাও।

কনসেপ্ট: Class syntax, default parameters, super() before this (TDZ).
*/

class Vehicle {
  constructor(brand = "Unknown", year = 2026) {
    this.brand = brand;
    this.year = year;
  }   
}     

class Car extends Vehicle {
  constructor(brand, year, doors = 4) {
      // this.doors = doors;
      super(brand, year);
      this.doors = doors;
  }
}

// const car1 = new Car("Toyota", 2024, 4);
const car1 = new Car("Toyota", 2024);
const car2 = new Car();

// console.log(car1);
// console.log(car2);

