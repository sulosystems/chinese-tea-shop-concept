/*  EDIT THIS FILE to change anything written on the site.
    Save, then refresh the browser. Keep the quotes and commas as they are.
    Everything here is placeholder information until you replace it.           */

window.SITE = {
  brand: {
    name: "Jade Cloud",
    chinese: "云翠",                 // shown in the logo
    tagline: "Chinese tea house",
    accent: "#b4321f",              // buttons and highlights
  },

  currency: "$",

  // HOW CUSTOMERS PAY
  // "email"  opens an email to orderEmail with the order written out
  // "link"   sends them to checkoutUrl (Shopify, Square, Stripe payment page...)
  checkout: {
    mode: "email",
    orderEmail: "",                 // e.g. "orders@yourshop.com"  (empty = preview mode)
    checkoutUrl: "",
    note: "Shipping and tax are confirmed before you pay.",
  },

  hero: {
    title: "Chinese tea,",
    accentTitle: "one leaf at a time.",
    text: "Loose-leaf teas from six classic regions, with simple brewing help for every one.",
    primaryButton: "Shop teas",
    secondaryButton: "How to brew",
  },

  // The scroll story (4 steps after the opening screen)
  story: [
    { title: "Whole leaves,", accent: "nothing swept up.", text: "Rolled, twisted or flat, the leaf stays in one piece so it can open slowly in water.",
      facts: [["Form", "Loose leaf"], ["Picked", "Spring and autumn"]] },
    { title: "Water at", accent: "the right heat.", text: "Cooler for green and white teas, near boiling for oolong, black and pu-erh.",
      facts: [["Green", "80°C / 175°F"], ["Oolong", "95°C / 203°F"]] },
    { title: "Cover it,", accent: "and wait a moment.", text: "A gaiwan holds the heat and the aroma. The first steep can be as short as twenty seconds.",
      facts: [["Vessel", "Gaiwan, 110 ml"], ["Leaf", "4 to 5 g"]] },
    { title: "Pour, sip,", accent: "then steep again.", text: "Good leaf gives several rounds, and each one tastes a little different.",
      facts: [["Rounds", "3 to 8"], ["Share", "2 to 3 cups"]] },
  ],

  shopTitle: "The tea shelf",
  shopText: "Sample range. Swap in your own teas, prices and photos.",

  /*  One block per tea. Add or delete blocks freely.
      image:  leave "" for the drawn tin, or put a photo in the images folder
              and write "images/dragon-well.jpg"
      liquor: the colour of the brewed tea
      temp in °C, seconds = first steep                                     */
  teas: [
    { id: "longjing", name: "Dragon Well", chinese: "龙井", type: "Green",  region: "Hangzhou, Zhejiang", notes: "Chestnut, sweet pea, soft finish", price: 18, weight: "50 g", temp: 80, seconds: 60, liquor: "#c9cc5a", image: "" },
    { id: "tieguanyin", name: "Iron Goddess", chinese: "铁观音", type: "Oolong", region: "Anxi, Fujian", notes: "Orchid, butter, long aftertaste", price: 22, weight: "50 g", temp: 95, seconds: 30, liquor: "#d9b848", image: "" },
    { id: "dahongpao", name: "Big Red Robe", chinese: "大红袍", type: "Oolong", region: "Wuyi Mountains, Fujian", notes: "Roasted, stone fruit, mineral", price: 28, weight: "50 g", temp: 98, seconds: 25, liquor: "#b4611f", image: "" },
    { id: "silverneedle", name: "Silver Needle", chinese: "白毫银针", type: "White", region: "Fuding, Fujian", notes: "Honeydew, hay, very gentle", price: 26, weight: "40 g", temp: 85, seconds: 60, liquor: "#e6d589", image: "" },
    { id: "keemun", name: "Keemun", chinese: "祁门红茶", type: "Black", region: "Qimen, Anhui", notes: "Cocoa, dried plum, light smoke", price: 16, weight: "50 g", temp: 95, seconds: 30, liquor: "#9e3b1b", image: "" },
    { id: "puerh", name: "Ripe Pu-erh", chinese: "熟普洱", type: "Pu-erh", region: "Menghai, Yunnan", notes: "Earth, date, smooth and dark", price: 20, weight: "100 g", temp: 100, seconds: 20, liquor: "#5e2413", image: "" },
    { id: "jasmine", name: "Jasmine Pearls", chinese: "茉莉龙珠", type: "Scented", region: "Fujian", notes: "Fresh jasmine, sweet and clean", price: 19, weight: "50 g", temp: 85, seconds: 45, liquor: "#d8d27a", image: "" },
  ],

  brewTitle: "Steep it with us",
  brewText: "Pick a tea and start the timer. Add ten seconds for each new round.",

  aboutTitle: "About the house",
  aboutText: "Tell your story here: who you are, how you found your growers, and why these teas. Two or three sentences is plenty.",

  // Replace with real customer words before launch, or set to [] to hide.
  reviews: [
    { quote: "Sample review. A customer's words about their favourite tea go here.", name: "Customer name", detail: "City" },
    { quote: "Sample review. Something about delivery, packing or brewing help.", name: "Customer name", detail: "City" },
  ],

  visit: {
    title: "Come by, or order in",
    address: "Your street address, City",
    hours: [["Tuesday to Friday", "11:00 to 18:00"], ["Saturday and Sunday", "10:00 to 17:00"], ["Monday", "Closed"]],
    email: "hello@example.com",
    phone: "Your phone number",
  },

  faq: [
    ["Where do you ship?", "Add your shipping areas and delivery times here."],
    ["How should I store tea?", "Keep it sealed, dry and away from light and strong smells."],
    ["Can I return an order?", "Add your return policy here."],
  ],
};
