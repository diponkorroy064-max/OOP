class Calculator {
      calculateTotal(price, quantity = 1, discountPercent = 0) {
            const subtotal = price * quantity;
            const discountAmount = (subtotal * discountPercent) / 100;
            return subtotal - discountAmount;
      }
}

const calc = new Calculator();

console.log(calc.calculateTotal(500));
console.log(calc.calculateTotal(500, 3));
console.log(calc.calculateTotal(500, 3, 10));
