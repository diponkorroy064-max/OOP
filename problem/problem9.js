// ৯. Simulated Method Overloading(Arguments & Type Dispatch)JavaScript - এ native method overloading নেই—তাই

// একটি ShapeCalculator ক্লাসে calculateArea(...) মেথড এমনভাবে বানাও যা আর্গুমেন্টের সংখ্যা ও ধরনের ওপর ভিত্তি করে ভিন্নভাবে কাজ করে: ১টি number আর্গুমেন্ট(radius) দিলে বৃত্তের ক্ষেত্রফল($\pi r ^ 2$) দেবে।

// ২টি number আর্গুমেন্ট(width, height) দিলে আয়তক্ষেত্রের ক্ষেত্রফল দেবে।১টি object আর্গুমেন্ট({ base, height }) দিলে ত্রিভুজের ক্ষেত্রফল($0.5 \times \text{ base } \times \text{ height }$) দেবে।

// অবৈধ ইনপুটে clear error দেবে।
// কনসেপ্ট: Overloading patterns in JS, parameter inspection, defensive validation.

class ShapeCalculator {
    calculateArea(...args) {
        if (args.length === 1 && typeof args[0] === 'number') {
            const radius = args[0];
            return Math.PI * radius * radius;
        }
        else if (args.length === 2 && typeof args[0] === 'number' && typeof args[1] === 'number') {
            const width = args[0];
            const height = args[1];
            return width * height;
        }
        else if (args.length === 1 && typeof args[0] === 'object' && args[0] !== null) {
            const { base, height } = args[0];
            if (typeof base === 'number' && typeof height === 'number') {
                return 0.5 * base * height;
            }
        }
        throw new Error('Invalid arguments for calculateArea');
    }
}

// Example usage:
const shapeCalculator = new ShapeCalculator();

console.log(shapeCalculator.calculateArea(5)); // Circle: 78.54
console.log(shapeCalculator.calculateArea(4, 6)); // Rectangle: 24
console.log(shapeCalculator.calculateArea({ base: 4, height: 6 })); // Triangle: 12
