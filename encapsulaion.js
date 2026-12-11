// Encapsulation in JavaScript
function createCounter() {
      let count = 0;
      return {
            increment: () => {
                  count++;
            },
            decrement: () => {
                  count--;
            },
            getCount: () => {
                  return count;
            }
      }
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
// console.log(counter.getCount());


// Encapsulation using  ES6 classes
class createCounters {
      #count = 0;
      increment() {
            this.#count++;
      }
      decrement() {
            this.#count--;
      }
      getCount() {
            return this.#count;
      }
}

const counters = new createCounters();
counters.increment();
counters.increment();
counters.increment();
counters.increment();
counters.increment();
counters.decrement();
// console.log(counters.getCount());



// Encapsulation with classes
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    getName() {
        return this.name;
    }

    getAge() {
        return this.age;
    }

    setName(name) {
        this.name = name;
    }

    setAge(age) {
        this.age = age;
    }
}
