/*
 * BORIS CAFE — MENU DATA
 * Edit prices and items here; the website updates automatically.
 * prices: [hot 8oz, iced 12oz, iced 16oz]  — use null where not available.
 * For single-price items use `price`.
 * tag: "best" = Best Seller, "fave" = Barista's Fave
 */
window.BORIS_MENU = {
  coffee: {
    label: "Coffee",
    title: "Fairway Brews",
    sub: "Coffee",
    groups: [
      {
        name: "Specials", img: "coffee",
        cols: ["", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Boris Signature Latte", img: "signature", desc: "Your fave cheesebread — now in coffee form", prices: [null, 190, 205], tag: "best" },
          { name: "Caramel Sunrise", desc: "Espresso + orange fizz + caramel", prices: [null, 180, 195] },
          { name: "Yuzu Eclipse", desc: "Espresso + yuzu fizz + plain cold foam", prices: [null, 205, 220] }
        ]
      },
      {
        name: "Classics", img: "coffee",
        cols: ["Hot 8oz", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Americano", desc: "Espresso + water", prices: [115, 140, 155] },
          { name: "Cafe Latte", desc: "Espresso + milk", prices: [125, 150, 165] },
          { name: "Cafe Mocha", desc: "Espresso + pure cacao tablea + milk", prices: [150, 175, 190], tag: "fave" },
          { name: "Vienna Latte", desc: "Espresso + vanilla + milk + plain cold foam + cocoa sprinkle", prices: [null, 175, 190] },
          { name: "Sea Salt Latte", desc: "Espresso + milk + sea salt cold foam", prices: [null, 175, 190], tag: "best" },
          { name: "Spanish Latte", desc: "Espresso + condensed milk + milk", prices: [150, 175, 190] },
          { name: "Hazelnut Latte", desc: "Espresso + hazelnut + milk", prices: [155, 180, 195] },
          { name: "Caramel Macchiato", desc: "Espresso + caramel + frothed milk", prices: [155, 180, 195] }
        ]
      },
      {
        name: "Guilty Pleasure", img: "biscoff",
        cols: ["", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Pistachio Triple Mocha", desc: "Espresso + milk + pure cacao tablea + dark choco + white choco + pistachio cold foam", prices: [null, 215, 230] },
          { name: "Biscoff Overload", img: "biscoff", desc: "Espresso + milk + Biscoff sauce + Biscoff cold foam + Biscoff biscuit", prices: [null, 215, 230], tag: "best" }
        ]
      },
      {
        name: "Twisted Classics", img: "americano",
        cols: ["Hot 8oz", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Peach Americano", desc: "Espresso + water + peach", prices: [null, 170, 185], tag: "fave" },
          { name: "Tropical Americano", desc: "Espresso + coconut water", prices: [null, 175, 190] },
          { name: "Salted Caramel Latte", desc: "Espresso + milk + sea salt cold foam + caramel", prices: [null, 200, 215] },
          { name: "Nutty Cafe Latte", desc: "Espresso + milk + hazelnut + pistachio cold foam", prices: [null, 210, 225] },
          { name: "Brown Sugar Oat Latte", desc: "Espresso + oat milk + brown sugar", prices: [165, 190, 205], tag: "fave" },
          { name: "Spiced Honey Almond Latte", desc: "Espresso + almond milk + organic honey + cinnamon sprinkle", prices: [200, 225, 240] }
        ]
      }
    ],
    extras: [
      {
        name: "Add-ons",
        items: [
          ["Sweetener", 25],
          ["Cold foam (plain / sea salt)", 25],
          ["Premium cold foam (matcha / pistachio / Biscoff / cheesecake)", 30],
          ["Biscoff biscuit", 10],
          ["Espresso shot (default: double shot)", 50],
          ["Matcha shot", 60],
          ["Liquor shot", 100]
        ]
      },
      {
        name: "Substitute",
        items: [
          ["Soda water", 20],
          ["Coconut water", 35],
          ["Oat milk", 40],
          ["Almond milk", 50]
        ]
      }
    ]
  },

  noncoffee: {
    label: "Non-Coffee",
    title: "Beyond the Greens",
    sub: "Non-Coffee",
    groups: [
      {
        name: "Matcha", img: "matcha",
        note: "Default milk: oat · Sub almond milk +10",
        cols: ["Hot 8oz", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Matcha Oat Latte", desc: "Matcha + oat milk", prices: [170, 195, 210], tag: "best" },
          { name: "Pink Meets Green", img: "pink", desc: "Strawberry + matcha + oat milk + matcha cold foam", prices: [null, 230, 245], tag: "fave" },
          { name: "Mango on the Green", desc: "Mango + matcha + oat milk + matcha cold foam", prices: [null, 230, 245] },
          { name: "Matcha Pistachio Dream", desc: "Matcha + oat milk + white chocolate + pistachio cold foam", prices: [null, 230, 245], tag: "fave" },
          { name: "Coco Matcha", desc: "Matcha + coconut water + matcha cold foam", prices: [null, 180, 195] },
          { name: "Sea Salt Matcha Latte", desc: "Matcha + oat milk + sea salt cold foam", prices: [null, 220, 235] },
          { name: "Biscoff Matcha Latte", desc: "Matcha + oat milk + Biscoff cold foam + Biscoff biscuit", prices: [null, 230, 245] }
        ]
      },
      {
        name: "Traditional", img: "tsokolate",
        cols: ["Hot 8oz", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Tsokolate", desc: "Pure cacao tablea + milk", prices: [100, 125, 140] },
          { name: "Horlicks", desc: "Horlicks classic malt + milk", prices: [105, 130, 145] },
          { name: "Horchata", desc: "Horchata + oat milk + cinnamon sprinkle", prices: [115, 140, 155] },
          { name: "Milo Dinosaur", desc: "Milo + condensed milk + milk", prices: [null, 110, 125] }
        ]
      },
      {
        name: "Drink Your Dessert", img: "dessert",
        cols: ["", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Biscoff Horlicks", desc: "Horlicks + milk + Biscoff cold foam + Biscoff biscuit", prices: [null, 170, 185], tag: "best" },
          { name: "Sea Salt Almond Tsokolate", desc: "Pure cacao tablea + almond milk + sea salt cold foam", prices: [null, 200, 215] },
          { name: "Strawberry Cheesecake Latte", desc: "Strawberry + milk + cheesecake cold foam", prices: [null, 175, 190] },
          { name: "Biscoff Cheesecake Latte", desc: "Biscoff + milk + cheesecake cold foam + Biscoff biscuit", prices: [null, 195, 210] },
          { name: "Matcha Cheesecake Latte", desc: "Matcha + oat milk + cheesecake cold foam", prices: [null, 230, 245] }
        ]
      },
      {
        name: "Fruit Fizz", img: "fizz",
        note: "Make it spiked +100 / shot",
        cols: ["", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Strawberry Sparkle", prices: [null, 155, 170], tag: "best" },
          { name: "Orange Mango Tango", prices: [null, 165, 180] },
          { name: "Yuzu Peach Pop", prices: [null, 170, 185] }
        ]
      },
      {
        name: "Iced Shaken Fruit Tea", img: "fizz",
        cols: ["", "Iced 12oz", "Iced 16oz"],
        items: [
          { name: "Yuzu Tea", prices: [null, 155, 170] },
          { name: "Peach Mango Tea", prices: [null, 165, 180], tag: "fave" }
        ]
      }
    ]
  },

  food: {
    label: "Food",
    title: "Bites",
    sub: "Pastries · Flat Bread · Pasta · Ramyeon",
    groups: [
      {
        name: "Pastries", img: "pastries",
        items: [
          { name: "Sea Salt Brownies", price: 95 },
          { name: "Biscoff Cookie", price: 95 },
          { name: "Red Velvet Cookie", price: 95 },
          { name: "Classic Butter Croissant", price: 95 },
          { name: "Pain au Chocolat", price: 115 }
        ]
      },
      {
        name: "Flat Bread", img: "flatbread",
        items: [
          { name: "Bacon & Sausage", price: 105 },
          { name: "Cheesy Pesto", price: 105 }
        ]
      },
      {
        name: "Pasta", img: "pasta",
        items: [
          { name: "Carbonara", price: 195 },
          { name: "Chicken Pesto", price: 195 }
        ]
      },
      {
        name: "Ramyeon", img: "ramyeon",
        note: "With cheese, egg & nori — ₱240 without drink · ₱190 with a drink (except alcoholic drinks)",
        items: [
          { name: "Noodle Soup", desc: "Mild spicy" },
          { name: "Stir-fried Noodles", desc: "Extra creamy or extra spicy" }
        ]
      }
    ],
    extras: [
      {
        name: "Ramyeon add-ons",
        items: [
          ["Extra cheese", 25],
          ["Extra egg", 15],
          ["Extra nori (+3 sheets)", 15]
        ]
      }
    ]
  },

  bar: {
    label: "The 19th Hole",
    title: "The 19th Hole",
    sub: "Buy 1, Take 1",
    groups: [
      {
        name: "Cocktails · Buy 1, Take 1", img: "cocktails",
        items: [
          { name: "Dirty Martini", desc: "Sweet & creamy with a kick", price: 400 },
          { name: "Midnight Negroni", desc: "Make your negroni dirty", price: 400 },
          { name: "Vodka Sunrise", desc: "Sweet & tangy", price: 400 }
        ]
      }
    ]
  }
};
