// Overwriting methods in inheritance
class Baba {
      name = "Diponkor Roy";
      age = 66;
      property = "Ten Million.";
}

class Chele extends Baba {
      my_name = "Hablu Roy";
      my_age = 11;
      property = "Twenty Million.";
}

const babaObj = new Baba();
const cheleObj = new Chele();

console.log(babaObj);
console.log(cheleObj);

