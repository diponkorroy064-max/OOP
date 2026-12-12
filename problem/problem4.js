// ৪. Encapsulation ও Private Fields(#)
// একটি UserSession ক্লাস বানাও যেখানে #passwordHash এবং #failedAttempts সম্পূর্ণ private থাকবে।

// বাইরে থেকে session.#passwordHash অ্যাক্সেস করা যাবে না|

// login(inputPassword) মেথড বানাও: ৩ বার ভুল পাসওয়ার্ড দিলে অ্যাকাউন্ট locked হয়ে যাবে এবং সঠিক পাসওয়ার্ড দিলেও(লক থাকা অবস্থায়) ঢুকতে দেবে না|

// কনসেপ্ট: Hard privacy(#), state guards, data hiding.


class UserSession {
      #passwordHash;
      #failedAttempts;
      #isLocked;
      constructor(passwordHash) {
            this.#passwordHash = passwordHash;
            this.#failedAttempts = 0;
            this.#isLocked = false;
      }

      login(inputPassword) {
            if (this.#isLocked) {
                  console.log("Account is locked. Please contact support.");
                  return false;
            }
            if (inputPassword === this.#passwordHash) {
                  this.#failedAttempts = 0;
                  return true;
            } else {
                  this.#failedAttempts++;
                  if (this.#failedAttempts >= 3) {
                        this.#isLocked = true;
                  }
                  return false;
            }
      }
}

const session = new UserSession("securePassword123");
console.log(session.login("wrongPassword"));
console.log(session.login("wrongPasswordss"));
console.log(session.login("wrongPassword123"));
console.log(session.login("wrongsPassword123"));

