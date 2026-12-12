// ১০. Static Properties, Static Methods ও Factory / Helper Utility

// একটি Task ক্লাস বানাও যেখানে প্রতিটি নতুন টাস্কের একটি auto - incremented id থাকবে(যেমন 1, 2, 3...)।
// মোট কতটি টাস্ক তৈরি হয়েছে তা ট্র্যাক করার জন্য একটি static #totalCreated = 0 counter রাখো।
// Task.getTotalCount() এবং Task.fromJSON(jsonString) নামে দুটি static মেথড যুক্ত করো।
// খেয়াল রেখো: instance.getTotalCount() যেন কাজ না করে, শুধু ক্লাস থেকেই কল করা যায়।
// কনসেপ্ট: Static state, static factory methods, instance vs.class scope.

class Task {      
    static #totalCreated = 0;

    constructor(description) {
        this.id = ++Task.#totalCreated;
        this.description = description;
    }

    static getTotalCount() {
        return Task.#totalCreated;
    }

    static fromJSON(jsonString) {
        const data = JSON.parse(jsonString);
        return new Task(data.description);
    }
}

// Example usage:
const task1 = new Task('Learn JavaScript');
const task2 = new Task('Build a project');

console.log(Task.getTotalCount());
console.log(task1.id); 
console.log(task2.id);
console.log(Task.fromJSON('{"description": "Read a book"}').id);
