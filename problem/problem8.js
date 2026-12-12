// ৮. Polymorphism via Shared Interface / Method Contract
// বিভিন্ন পেমেন্ট মেথড(CardPayment, MobileBankingPayment, CashOnDelivery) এর জন্য আলাদা ক্লাস বানাও, যাদের সবার একটি কমন মেথড থাকবে: pay(amount)।

// একটি CheckoutService ক্লাস বানাও যার processOrder(paymentMethod, amount) মেথড জানবে না কোন পেমেন্ট মেথড আসছে—শুধু paymentMethod.pay(amount) কল করবে।

// নতুন পেমেন্ট মেথড যোগ করলে যেন CheckoutService না বদলেই কাজ করে।

// কনসেপ্ট: Runtime polymorphism, duck typing / polymorphic dispatch.


class CardPayment {
    pay(amount) {
        console.log(`Paid ${amount} using Card Payment.`);
    }
}

class MobileBankingPayment {
    pay(amount) {
        console.log(`Paid ${amount} using Mobile Banking Payment.`);
      }
}

class CashOnDelivery {
    pay(amount) {
        console.log(`Paid ${amount} using Cash on Delivery.`);
    }
}

class CheckoutService {
    processOrder(paymentMethod, amount) {
        paymentMethod.pay(amount);
      }
}

// Example usage:
const checkoutService = new CheckoutService();
const cardPayment = new CardPayment();
const mobileBankingPayment = new MobileBankingPayment();
const cashOnDelivery = new CashOnDelivery();

checkoutService.processOrder(cardPayment, 100);
checkoutService.processOrder(mobileBankingPayment, 200);
checkoutService.processOrder(cashOnDelivery, 300);

