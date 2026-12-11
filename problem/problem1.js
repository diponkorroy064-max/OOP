/*
১. Object Literal ও this Binding Trap
একটি cart অবজেক্ট তৈরি করো যেখানে items(প্রতিটির name, price, qty) এবং getTotal() মেথড থাকবে।

cart.getTotal() কল করলে মোট মূল্য রিটার্ন করবে।

এরপর const totalFn = cart.getTotal; আলাদা ভেরিয়েবলে নিয়ে totalFn() কল করলে কেন বা কীভাবে this হারিয়ে যায় তা বুঝে নাও এবং bind বা arrow / method pattern দিয়ে এমনভাবে সমাধান করো যাতে detached অবস্থাতেও সঠিক রেজাল্ট পাওয়া যায়(অথবা নির্দিষ্ট context পাস করা যায়)।

কনসেপ্ট: Implicit vs.explicit this binding, bind().
*/

const cart = {
      items: [
            { name: "Banana", price: 10, qty: 2 },
            { name: "Apple", price: 20, qty: 1 },
            { name: "Orange", price: 15, qty: 3 },
            { name: "Grape", price: 25, qty: 2 }
      ],
      getTotal : function() {
            return this.items.reduce((total, item) => total + (item.price * item.qty), 0);
      }
}
console.log(cart.getTotal()); 

const totalFn = cart.getTotal.bind(cart); 
console.log(totalFn());


