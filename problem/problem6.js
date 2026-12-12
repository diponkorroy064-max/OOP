// ৬. Method Overriding ও super.method() Reuse
// একটি Employee ক্লাস বানাও যার calculateSalary() মেথড baseSalary রিটার্ন করে।

// Manager ক্লাস Employee - কে extend করবে এবং bonus প্রপার্টি নেবে।

// Manager - এর calculateSalary() মেথড পুরো লজিক কপি না করে super.calculateSalary() + this.bonus ব্যবহার করে চূড়ান্ত বেতন রিটার্ন করবে।

// কনসেপ্ট: Method overriding, calling parent methods via super.


class Employee {
      constructor(baseSalary) {
            this.baseSalary = baseSalary;
      }

      calculateSalary() {
            return this.baseSalary;
      }
}

class Manager extends Employee {
      constructor(baseSalary, bonus) {
            super(baseSalary);
            this.bonus = bonus;
      }

      calculateSalary() {
            return super.calculateSalary() + this.bonus;
      }
}

const employee = new Employee(50000);
const manager = new Manager(70000, 15000);

console.log("Employee Salary:", employee.calculateSalary()); // Output: 50000
console.log("Manager Salary:", manager.calculateSalary()); // Output: 85000

