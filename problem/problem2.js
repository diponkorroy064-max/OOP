/*
২. Constructor Function ও Prototype Memory Efficiency
একটি BankAccount constructor function বানাও যা ownerName এবং balance নেবে, এবং deposit(amount), withdraw(amount), ও getStatement() মেথড থাকবে।

মেথডগুলো সরাসরি this এর ভেতর না লিখে BankAccount.prototype এ যুক্ত করো।

withdraw করার সময় ব্যালেন্সের চেয়ে বেশি টাকা তুলতে চাইলে বা amount <= 0 হলে যেন ব্যালেন্স নষ্ট না হয় এবং স্পষ্ট error/message দেয়।

কনসেপ্ট: new keyword mechanics, prototype chain, shared methods vs. instance properties.
*/

const BankAccount = function (ownerName, balance) {
      this.ownerName = ownerName;
      this.balance = balance;

}

BankAccount.prototype.deposit = function(amount) {
      if (amount <= 0) {
            return "Deposit amount must be greater than zero.";
      }
      this.balance += amount;
      return `Deposited ${amount}. New balance: ${this.balance}`;
}

BankAccount.prototype.withdraw = function(amount) {
      if (amount <= 0) {
            return "Withdraw amount must be greater than zero.";
      }
      if (amount > this.balance) {
            return "Insufficient balance.";
      }
      this.balance -= amount;
      return `Withdrew ${amount}. New balance: ${this.balance}`;
}

BankAccount.prototype.getStatement = function() {
      return `Owner: ${this.ownerName}, Balance: ${this.balance}`;
}     

const account1 = new BankAccount("Diponkor Roy", 1000);
// console.log(account1.deposit(500));
// console.log(account1.withdraw(200));
// console.log(account1.getStatement());

const account2 = new BankAccount("Al-Amin Tarek", 2000);
// console.log(account2.deposit(1000));
// console.log(account2.withdraw(500));
// console.log(account2.getStatement());

const account3 = new BankAccount("Salman Khan", 500);
// console.log(account3.deposit(300));
// console.log(account3.withdraw(1000));
// console.log(account3.getStatement());
