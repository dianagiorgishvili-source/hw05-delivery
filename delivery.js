/*
 * პროგრამა: მიტანის საფასურის გამომთვლელი
 * აღწერა: ეს პროგრამა ითვლის შეკვეთის მიტანის ფასს თანხის, მანძილისა და წევრობის მიხედვით.
 * საფასურის წესები:
 * - მიტანა უფასოა წევრებისთვის (isMember === true) ან 50 ლარი და მეტი შეკვეთისთვის.
 * - სხვა შემთხვევაში, მიტანის ფასია 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.
 */

// data
const orderTotal = 35; // შეკვეთის ჯამი (ლარებში)
const distance = 10;   // მანძილი (კილომეტრებში)
const isMember = false; // წევრია თუ არა (true ან false)

// calculation
const baseFee = 3;
const perKmFee = 0.5;
let deliveryFee = baseFee + (distance * perKmFee);

// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
}

// result
if (deliveryFee === 0) {
  console.log(თქვენი შეკვეთის ჯამია ${orderTotal} ლარი. მიტანა უფასოა!);
} else {
  console.log(თქვენი შეკვეთის ჯამია ${orderTotal} ლარი (${distance} კმ). მიტანის საფასურია ${deliveryFee} ლარი.);
}
Compose
