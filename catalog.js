const PRODUCTS = [
  {id:1,name:"Wireless Noise Cancelling Headphones Pro",cat:"Electronics",price:5749,old:8280,rating:4.5,reviews:128,img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",badge:"-30%"},
  {id:2,name:"Smart Watch Series 8 · Fitness Tracker",cat:"Electronics",price:4024,old:5750,rating:4.0,reviews:84,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",badge:"New"},
  {id:3,name:"AirFlex Running Sneakers · Unisex",cat:"Fashion",price:3334,old:3910,rating:5.0,reviews:203,img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",badge:"-15%"},
  {id:4,name:"4K Action Camera with WiFi & Remote",cat:"Electronics",price:7130,old:9545,rating:4.5,reviews:67,img:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",badge:"-25%"},
  {id:5,name:"Classic Leather Watch · Waterproof",cat:"Fashion",price:2184,old:2760,rating:5.0,reviews:312,img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80",badge:"-20%"},
  {id:6,name:"Pro Gaming Controller · Wireless",cat:"Electronics",price:3794,old:4255,rating:4.5,reviews:95,img:"https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=400&q=80",badge:"-10%"},
  {id:7,name:"UltraBook Air 14\" · 16GB RAM",cat:"Electronics",price:49449,old:55200,rating:4.0,reviews:41,img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",badge:"New"},
  {id:8,name:"Portable Bluetooth Speaker · Waterproof",cat:"Electronics",price:2529,old:3910,rating:5.0,reviews:176,img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",badge:"-35%"},
  {id:9,name:"6.7\" Smartphone · 128GB · 50MP",cat:"Phones",price:21274,old:27370,rating:4.5,reviews:209,img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",badge:"-22%"},
  {id:10,name:"NutriBlend Pro · 1000W Blender",cat:"Appliances",price:4944,old:7130,rating:5.0,reviews:154,img:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&q=80",badge:"-30%"},
  {id:11,name:"Premium Cotton T-Shirt · 3-Pack",cat:"Fashion",price:1494,old:2070,rating:5.0,reviews:88,img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",badge:"New"},
  {id:12,name:"Travel Backpack · USB · Water Resistant",cat:"Fashion",price:2874,old:3795,rating:4.5,reviews:112,img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",badge:"-25%"},
  {id:13,name:"Wireless Earbuds · Noise Cancelling",cat:"Electronics",price:3449,old:4599,rating:4.5,reviews:245,img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",badge:"-25%"},
  {id:14,name:"Men's Formal Dress Shirt · Slim Fit",cat:"Fashion",price:1724,old:2299,rating:4.0,reviews:76,img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80",badge:"-25%"},
  {id:15,name:"Stainless Steel Cookware Set · 10-Piece",cat:"Home",price:8624,old:11499,rating:4.5,reviews:63,img:"https://images.unsplash.com/photo-1584990347449-a8a3b4c6e1f5?w=400&q=80",badge:"-25%"},
  {id:16,name:"Yoga Mat · Non-Slip · 6mm",cat:"Sports",price:1724,old:2299,rating:5.0,reviews:189,img:"https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=80",badge:"-25%"},
  {id:17,name:"Men's Running Shorts · Quick Dry",cat:"Sports",price:1494,old:1999,rating:4.5,reviews:94,img:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&q=80",badge:"-25%"},
  {id:18,name:"Car Phone Mount · Magnetic 360°",cat:"Automobile",price:1034,old:1379,rating:4.5,reviews:156,img:"https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400&q=80",badge:"-25%"},
  {id:19,name:"Luxury Leather Handbag · Gold Hardware",cat:"Luxury",price:11499,old:14999,rating:5.0,reviews:52,img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80",badge:"-23%"},
  {id:20,name:"Unisex Sunglasses · UV400",cat:"Luxury",price:1954,old:2599,rating:4.5,reviews:178,img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80",badge:"-25%"}
];

const PRODUCT_SECTIONS = [
  {cat:"Electronics",basePrice:1200,step:650,names:[
    "Mechanical Keyboard with RGB Backlight","27-Inch Full HD Monitor","USB-C Multiport Hub","Wireless HD Webcam","Portable SSD 1TB","Dual-Band Wi-Fi Router","Adjustable Monitor Stand","Rechargeable Power Bank 20000mAh","Fast USB-C Wall Charger","Smart Wi-Fi Plug"
  ]},
  {cat:"Fashion",basePrice:950,step:420,names:[
    "Everyday Zip-Up Hoodie","Classic Chino Trousers","Lightweight Rain Jacket","Leather-Style Belt","Floral Summer Dress","Canvas Slip-On Shoes","Knit Winter Scarf","Everyday Denim Jacket","Cotton Polo Shirt","Packable Travel Hat"
  ]},
  {cat:"Phones",basePrice:6500,step:2100,names:[
    "Entry-Level Android Smartphone 64GB","Dual-SIM Smartphone 128GB","5G Smartphone with AMOLED Display","Rugged Outdoor Smartphone","Compact Smartphone 128GB","Smartphone with 5000mAh Battery","Foldable Smartphone with Dual Displays","Large-Button Smartphone for Seniors","108MP Camera Smartphone","High-Refresh-Rate Gaming Smartphone"
  ]},
  {cat:"Home",basePrice:500,step:340,names:[
    "Cotton Bed Sheet Set Queen","Memory Foam Pillow Pair","Woven Storage Basket Set","Blackout Window Curtains","Decorative Table Lamp","Non-Slip Bath Mat","Wall-Mounted Floating Shelf","Soft Microfiber Duvet Cover","Stainless Steel Water Bottle Set","Minimalist Wall Clock"
  ]},
  {cat:"Appliances",basePrice:1400,step:950,names:[
    "Compact Air Fryer 4L","Electric Kettle with Auto Shutoff","Digital Rice Cooker 1.8L","Handheld Garment Steamer","Portable Vacuum Cleaner","Two-Slice Toaster","Countertop Microwave 20L","Electric Coffee Grinder","Rechargeable Table Fan","Food Chopper with Glass Bowl"
  ]},
  {cat:"Sports",basePrice:700,step:520,names:[
    "Adjustable Dumbbell Pair","Resistance Band Set","Stainless Steel Sports Bottle","Foam Roller for Recovery","Badminton Racket Set","Skipping Rope with Counter","Cycling Helmet with LED","Foldable Camping Chair","Waterproof Hiking Backpack","Football Training Cones Set"
  ]},
  {cat:"Luxury",basePrice:4500,step:1800,names:[
    "Structured Evening Clutch Bag","Stainless Steel Chronograph Watch","Italian-Style Leather Wallet","Pearl Pendant Necklace","Aviator Sunglasses with Case","Premium Leather Travel Bag","Crystal Drop Earrings","Cashmere-Feel Wrap Shawl","Gold-Tone Bracelet Set","Classic Dress Watch"
  ]},
  {cat:"Automobile",basePrice:650,step:760,names:[
    "Compact Car Emergency Kit","Microfiber Car Cleaning Set","Universal Seat Organizer","Portable Tire Inflator","Car Dash Camera 1080p","Rechargeable LED Work Light","Universal Steering Wheel Cover","Car Trunk Storage Organizer","Digital Tire Pressure Gauge","Car Jump Starter Power Pack"
  ]},
  {cat:"Beauty",basePrice:350,step:300,names:[
    "Gentle Facial Cleanser 200ml","Daily Moisturizing Lotion","Vitamin C Face Serum","Soft Makeup Brush Set","Reusable Makeup Remover Pads","Nourishing Hair Oil","Matte Lip Colour Set","Wide-Tooth Detangling Comb","Nail Care Manicure Kit","SPF 50 Daily Sunscreen"
  ]},
  {cat:"Kids & Toys",basePrice:550,step:420,names:[
    "Wooden Building Blocks Set","Creative Art Supplies Kit","Plush Animal Toy","Beginner Science Experiment Kit","Magnetic Drawing Board","Colourful Jigsaw Puzzle 100-Piece","Kids' Outdoor Bubble Set","Soft Baby Blanket","Stacking Cups for Toddlers","Junior Table Tennis Set"
  ]},
  {cat:"Grocery",basePrice:220,step:180,names:[
    "Whole Grain Breakfast Cereal","Premium Kenyan Ground Coffee","Herbal Tea Variety Pack","Natural Peanut Butter Jar","Dried Fruit Snack Mix","Extra Virgin Olive Oil 500ml","Organic Honey Squeeze Bottle","Pasta and Sauce Pantry Bundle","Roasted Cashew Nuts Pack","Cocoa Baking Powder Tin"
  ]},
  {cat:"Office",basePrice:280,step:320,names:[
    "Hardcover Ruled Notebook Set","Ergonomic Desk Wrist Rest","Adjustable Laptop Riser","Fine Tip Pen Set 12-Pack","A4 Document Folder Bundle","Wireless Presenter Remote","Desktop Cable Organizer Kit","Compact LED Desk Light","Weekly Planner Pad","Comfort Grip Office Scissors"
  ]},
  {cat:"Pets",basePrice:400,step:420,names:[
    "Adjustable Pet Walking Harness","Plush Washable Pet Bed","Stainless Steel Feeding Bowl Set","Interactive Feather Cat Toy","Durable Dog Chew Toy","Pet Grooming Brush","Travel Water Bottle for Pets","Collapsible Litter Scoop","Reflective Pet Collar","Pet Treat Storage Canister"
  ]},
  {cat:"Garden",basePrice:550,step:460,names:[
    "Indoor Ceramic Planter Set","Garden Hand Tool Kit","Adjustable Garden Hose Nozzle","Seed Starter Tray Set","Solar Pathway Light Pair","Watering Can with Long Spout","Pruning Shears with Safety Lock","Balcony Herb Growing Kit","Outdoor Kneeling Pad","Reusable Plant Support Clips"
  ]}
];

let nextProductId = PRODUCTS.length + 1;
for (const section of PRODUCT_SECTIONS) {
  section.names.forEach((name, index) => {
    const price = section.basePrice + section.step * index;
    const old = Math.round(price * (1.15 + (index % 4) * 0.05));
    const discount = Math.round((1 - price / old) * 100);
    PRODUCTS.push({
      id: nextProductId++,
      name,
      cat: section.cat,
      price,
      old,
      rating: 4 + (index % 6) / 5,
      reviews: 24 + ((nextProductId * 17) % 260),
      img: PRODUCTS[(nextProductId - 22) % 20].img,
      badge: index % 5 === 0 ? "New" : `-${discount}%`
    });
  });
}

if (typeof module !== "undefined") module.exports = PRODUCTS;
