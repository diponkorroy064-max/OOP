// ৫. Getters ও Setters দিয়ে Validation
// একটি Rectangle ক্লাস বানাও যেখানে width এবং height প্রপার্টি থাকবে।

// get area() এবং get perimeter() getter বানাও যা ডাইনামিকভাবে মান হিসাব করবে(property হিসেবে অ্যাক্সেস হবে, ফাংশন কল হিসেবে নয়)।

// set width(val) এবং set height(val) setter এমনভাবে লেখো যাতে 0 বা negative সংখ্যা সেট করতে চাইলে Error throw করে।

// কনসেপ্ট: Computed properties, accessor validation.

class Rectangle {
      constructor(width, height) {
            this._width = width;
            this._height = height;
      }

      get area() {
            return this._width * this._height;
      }

      get perimeter() {
            return 2 * (this._width + this._height);
      }

      set width(val) {
            if (val <= 0) {
                  throw new Error("Width must be a positive number.");
            }
            this._width = val;
      }

      set height(val) {
            if (val <= 0) {
                  throw new Error("Height must be a positive number.");
            }
            this._height = val;
      }
}

const rect1 = new Rectangle(5, 10);
// console.log("Area:", rect1.area);
// console.log("Perimeter:", rect1.perimeter);

// rect1.width = 15;
// rect1.height = 20;
// console.log("Updated Area:", rect1.area);
// console.log("Updated Perimeter:", rect1.perimeter);

rect1.width = 15;
rect1.height = 20;
// console.log("Updated Area:", rect1.area);
// console.log("Updated Perimeter:", rect1.perimeter);


try {
      rect1.width = -5;
} catch (error) {
      console.log("Caught error:", error.message);
}

try {
      rect1.height = -20;
} catch (error) {
      console.log("Caught error:", error.message);
}
// console.log("Final Area:", rect1.area);
// console.log("Final Perimeter:", rect1.perimeter);

