// ৮. Polymorphism via Shared Interface / Method Contract
// বিভিন্ন পেমেন্ট মেথড(CardPayment, MobileBankingPayment, CashOnDelivery) এর জন্য আলাদা ক্লাস বানাও, যাদের সবার একটি কমন মেথড থাকবে: pay(amount)।

// একটি CheckoutService ক্লাস বানাও যার processOrder(paymentMethod, amount) মেথড জানবে না কোন পেমেন্ট মেথড আসছে—শুধু paymentMethod.pay(amount) কল করবে।

// নতুন পেমেন্ট মেথড যোগ করলে যেন CheckoutService না বদলেই কাজ করে।

// কনসেপ্ট: Runtime polymorphism, duck typing / polymorphic dispatch.


