// static keyword in inheritance
class Baba {
      static staticBaba() {
            return "This is a static method in the Baba class.";
      }
}

class Chele extends Baba {
      static staticChele() {
            return "This is a static method in the Chele class.";
      }
}

console.log(Baba.staticBaba());
// console.log(Baba.staticChele());        // cannot access
// console.log(Chele.staticBaba());
// console.log(Chele.staticChele());
