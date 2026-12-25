// Menu from the shop sign. Changes here only apply to a new install or after "Delete all my records".
const CONFIG = {
  key: "mabheniza_take_away_v1",
  whatsapp: "27847859146", // Ndlovu Business Technologies
  starterProducts: Object.entries({
    "Something meaty": "IZINSO:70|ISIBINDI:70|SAUSAGE:6|YABABA:12|HALF CHICKEN:70|FULL CHICKEN:140|VIENNA:2|INQINA:1.5",
    "Combos": "WINGS WITH FRIES:50|FISH WITH FRES:30|QUANTER LEG WITH FRIES:40|SLICES WITH FRIES AND CHEESE:18|IGWINYA WITH POLONY:6|IGWINYA WITH CHEESE:8|IGWINYA WITH FRIES:12",
    "Foody": "FRIES:20|BURGER:40|UMKHUBA / SHIBOBO:35|HOT DOG:15|IGWINYA:5",
    "Quality": "BEEF + 2 BURGER & FRIES:130|WINGS + 2 BURGER & FRIES:130",
    "Cakes": "SNOWBALL:5|CUPCAKE:4",
    "Drinks": "COO-EE:10|COCA-COLA:22|REEBOST:11|SCORE:12|SWITCH:11|POWERRADE:15|AQUELLE:13",
    "Extras": "CHEESE:3|POLONY:1.5",
    "Ice creams": "MILKY PIE:12|FRUITY LICKS:5"
  }).flatMap(([cat, list], c) => list.split("|").map((s, i) => {
    const [name, price] = s.split(":");
    return { id: `s${c}_${i}`, cat, name, price: +price, trackStock: false, stock: 0 };
  }))
};
