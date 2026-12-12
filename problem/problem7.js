// ৭.Multi - Level Inheritance Chain :
// একটি ৩-স্তরের inheritance chain তৈরি করো: LivingBeing → Plant → Crop(যেমন RiceCrop)।

// প্রতিটি লেভেলে নিজস্ব প্রপার্টি ও মেথড থাকবে(যেমন isAlive, photosynthesize(), harvestSeason)।

// একটি Crop ইনস্ট্যান্স তৈরি করে prototype chain ধরে তিনটি লেভেলের প্রপার্টি ও মেথড কীভাবে কাজ করে তা যাচাই করো।

// কনসেপ্ট: Multi - level inheritance, prototype lookup order.

class LivingBeing {
      constructor() {
            this.isAlive = true;
      }
}

class Plant extends LivingBeing {
      constructor() {
            super();
            this.hasChlorophyll = true;
            this.canPhotosynthesize = true;
      }
}

class Crop extends Plant {
      constructor(harvestSeason) {
            super();
            this.harvestSeason = harvestSeason;
      }
}

const riceCrop = new Crop("Autumn");
console.log("Is Rice Crop Alive?", riceCrop.isAlive);
console.log("Does Rice Crop Photosynthesize?", riceCrop.canPhotosynthesize);
console.log("Rice Crop Harvest Season:", riceCrop.harvestSeason);

