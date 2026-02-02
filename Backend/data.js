// const products = [
  
//   {
//     "id": 1,
//     "name": "Classic White Tee",
//     "category": "Men",
//     "price": 19.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300"
//   },
//   {
//     "id": 2,
//     "name": "Slim Fit Denim Jeans",
//     "category": "Men",
//     "price": 49.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=300"
//   },
//   {
//     "id": 3,
//     "name": "Leather Biker Jacket",
//     "category": "Men",
//     "price": 129.99,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1551028919-ac7675cf5c63?w=300"
//   },
//   {
//     "id": 4,
//     "name": "Crew Neck Sweater",
//     "category": "Men",
//     "price": 39.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=300"
//   },
//   {
//     "id": 5,
//     "name": "Casual Chino Shorts",
//     "category": "Men",
//     "price": 29.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300"
//   },
//   {
//     "id": 6,
//     "name": "Oxford Button-Down Shirt",
//     "category": "Men",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300"
//   },
//   {
//     "id": 7,
//     "name": "Puffer Vest",
//     "category": "Men",
//     "price": 59.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300"
//   },
//   {
//     "id": 8,
//     "name": "Graphic Print T-Shirt",
//     "category": "Men",
//     "price": 24.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.1,
//     "image": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300"
//   },
//   {
//     "id": 9,
//     "name": "Formal Trousers",
//     "category": "Men",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300"
//   },
//   {
//     "id": 10,
//     "name": "Cargo Pants",
//     "category": "Men",
//     "price": 42.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1517445312882-6617dd252c91?w=300"
//   },
//   {
//     "id": 11,
//     "name": "Running Hoodie",
//     "category": "Men",
//     "price": 34.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300"
//   },
//   {
//     "id": 12,
//     "name": "Plaid Flannel Shirt",
//     "category": "Men",
//     "price": 32.99,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=300"
//   },
//   {
//     "id": 13,
//     "name": "Denim Jacket",
//     "category": "Men",
//     "price": 65.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=300"
//   },
//   {
//     "id": 14,
//     "name": "Basic Polo Shirt",
//     "category": "Men",
//     "price": 22.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1625910515337-f2715615d18d?w=300"
//   },
//   {
//     "id": 15,
//     "name": "Wool Blend Coat",
//     "category": "Men",
//     "price": 149.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.9,
//     "image": "https://images.unsplash.com/photo-1512353087810-25dfcd100962?w=300"
//   },
//   {
//     "id": 16,
//     "name": "Activewear Shorts",
//     "category": "Men",
//     "price": 18.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1617366373801-6c4a63583279?w=300"
//   },
//   {
//     "id": 17,
//     "name": "Striped Cotton Shirt",
//     "category": "Men",
//     "price": 38.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=300"
//   },
//   {
//     "id": 18,
//     "name": "V-Neck Cardigan",
//     "category": "Men",
//     "price": 44.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1589465885857-44ed452a84e3?w=300"
//   },
//   {
//     "id": 19,
//     "name": "Linen Summer Pants",
//     "category": "Men",
//     "price": 39.99,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"
//   },
//   {
//     "id": 20,
//     "name": "Heavyweight Hoodie",
//     "category": "Men",
//     "price": 54.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300"
//   },
//   {
//     "id": 21,
//     "name": "Floral Summer Dress",
//     "category": "Women",
//     "price": 49.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300"
//   },
//   {
//     "id": 22,
//     "name": "High-Waist Skinny Jeans",
//     "category": "Women",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300"
//   },
//   {
//     "id": 23,
//     "name": "Cropped Knit Sweater",
//     "category": "Women",
//     "price": 34.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=300"
//   },
//   {
//     "id": 24,
//     "name": "Silk Blouse",
//     "category": "Women",
//     "price": 69.99,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=300"
//   },
//   {
//     "id": 25,
//     "name": "Maxi Skirt",
//     "category": "Women",
//     "price": 39.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300"
//   },
//   {
//     "id": 26,
//     "name": "Oversized Denim Jacket",
//     "category": "Women",
//     "price": 59.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?w=300"
//   },
//   {
//     "id": 27,
//     "name": "Athletic Leggings",
//     "category": "Women",
//     "price": 29.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=300"
//   },
//   {
//     "id": 28,
//     "name": "Cocktail Party Dress",
//     "category": "Women",
//     "price": 89.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.9,
//     "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300"
//   },
//   {
//     "id": 29,
//     "name": "Cozy Cardigan",
//     "category": "Women",
//     "price": 42.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1624460773099-da1803730704?w=300"
//   },
//   {
//     "id": 30,
//     "name": "Leather Mini Skirt",
//     "category": "Women",
//     "price": 49.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1582142327529-fa3c28a2a5e1?w=300"
//   },
//   {
//     "id": 31,
//     "name": "Basic Cotton Tank Top",
//     "category": "Women",
//     "price": 14.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=300"
//   },
//   {
//     "id": 32,
//     "name": "Formal Blazer",
//     "category": "Women",
//     "price": 79.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=300"
//   },
//   {
//     "id": 33,
//     "name": "Wide-Leg Trousers",
//     "category": "Women",
//     "price": 54.99,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=300"
//   },
//   {
//     "id": 34,
//     "name": "Sports Bra",
//     "category": "Women",
//     "price": 24.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1571945153262-854562b30f78?w=300"
//   },
//   {
//     "id": 35,
//     "name": "Bohemian Tunic",
//     "category": "Women",
//     "price": 38.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1605763240004-7e93b172d754?w=300"
//   },
//   {
//     "id": 36,
//     "name": "Turtle Neck Sweater",
//     "category": "Women",
//     "price": 36.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=300"
//   },
//   {
//     "id": 37,
//     "name": "Pencil Skirt",
//     "category": "Women",
//     "price": 32.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1582142839970-2b9e04b60f65?w=300"
//   },
//   {
//     "id": 38,
//     "name": "Satin Slip Dress",
//     "category": "Women",
//     "price": 59.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1596627195652-329e378f9ee1?w=300"
//   },
//   {
//     "id": 39,
//     "name": "Mom Jeans",
//     "category": "Women",
//     "price": 48.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1586525198428-225f6f12cff5?w=300"
//   },
//   {
//     "id": 40,
//     "name": "Raincoat",
//     "category": "Women",
//     "price": 65.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=300"
//   },
//   {
//     "id": 41,
//     "name": "Snapback Cap",
//     "category": "Accessories",
//     "price": 24.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300"
//   },
//   {
//     "id": 42,
//     "name": "Leather Belt",
//     "category": "Accessories",
//     "price": 34.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=300"
//   },
//   {
//     "id": 43,
//     "name": "Aviator Sunglasses",
//     "category": "Accessories",
//     "price": 119.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300"
//   },
//   {
//     "id": 44,
//     "name": "Wool Scarf",
//     "category": "Accessories",
//     "price": 29.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1520908615049-13c487483196?w=300"
//   },
//   {
//     "id": 45,
//     "name": "Canvas Backpack",
//     "category": "Accessories",
//     "price": 54.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
//   },
//   {
//     "id": 46,
//     "name": "Ankle Socks (3-Pack)",
//     "category": "Accessories",
//     "price": 12.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=300"
//   },
//   {
//     "id": 47,
//     "name": "Classic Wristwatch",
//     "category": "Accessories",
//     "price": 149.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.9,
//     "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300"
//   },
//   {
//     "id": 48,
//     "name": "Beanie Hat",
//     "category": "Accessories",
//     "price": 19.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=300"
//   },
//   {
//     "id": 49,
//     "name": "Tote Bag",
//     "category": "Accessories",
//     "price": 24.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=300"
//   },
//   {
//     "id": 50,
//     "name": "Running Shoes",
//     "category": "Footwear",
//     "price": 89.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
//   },
//   {
//     "id": 51,
//     "name": "Leather Loafers",
//     "category": "Footwear",
//     "price": 110.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=300"
//   },
//   {
//     "id": 52,
//     "name": "Chelsea Boots",
//     "category": "Footwear",
//     "price": 135.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=300"
//   },
//   {
//     "id": 53,
//     "name": "Slip-On Sandals",
//     "category": "Footwear",
//     "price": 29.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300"
//   },
//   {
//     "id": 54,
//     "name": "High-Top Sneakers",
//     "category": "Footwear",
//     "price": 75.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300"
//   },
//   {
//     "id": 55,
//     "name": "Hiking Boots",
//     "category": "Footwear",
//     "price": 120.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1620138546344-7b2c38516edf?w=300"
//   },
//   {
//     "id": 56,
//     "name": "Heels",
//     "category": "Footwear",
//     "price": 69.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300"
//   },
//   {
//     "id": 57,
//     "name": "Espadrilles",
//     "category": "Footwear",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300"
//   },
//   {
//     "id": 58,
//     "name": "Winter Boots",
//     "category": "Footwear",
//     "price": 140.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1517228708729-1b918659d164?w=300"
//   },
//   {
//     "id": 59,
//     "name": "Slide Slippers",
//     "category": "Footwear",
//     "price": 19.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.1,
//     "image": "https://images.unsplash.com/photo-1579295597333-130f3a4cf17f?w=300"
//   },
//   {
//     "id": 60,
//     "name": "Oxford Shoes",
//     "category": "Footwear",
//     "price": 105.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=300"
//   },
//   {
//     "id": 61,
//     "name": "Fleece Jacket",
//     "category": "Men",
//     "price": 49.99,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=300"
//   },
//   {
//     "id": 62,
//     "name": "Tracksuit Bottoms",
//     "category": "Men",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1552160793-cb296225d7e5?w=300"
//   },
//   {
//     "id": 63,
//     "name": "Corduroy Shirt",
//     "category": "Men",
//     "price": 42.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=300"
//   },
//   {
//     "id": 64,
//     "name": "Baseball Jersey",
//     "category": "Men",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=300"
//   },
//   {
//     "id": 65,
//     "name": "Windbreaker",
//     "category": "Men",
//     "price": 60.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1520975661595-6453be3f7070?w=300"
//   },
//   {
//     "id": 66,
//     "name": "Suit Jacket",
//     "category": "Men",
//     "price": 150.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1594938298603-c8148c47e356?w=300"
//   },
//   {
//     "id": 67,
//     "name": "Waistcoat",
//     "category": "Men",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300"
//   },
//   {
//     "id": 68,
//     "name": "Long Sleeve Henley",
//     "category": "Men",
//     "price": 28.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=300"
//   },
//   {
//     "id": 69,
//     "name": "Board Shorts",
//     "category": "Men",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1531306352992-0b89ebc9b881?w=300"
//   },
//   {
//     "id": 70,
//     "name": "Thermal Undershirt",
//     "category": "Men",
//     "price": 18.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300"
//   },
//   {
//     "id": 71,
//     "name": "Wrap Dress",
//     "category": "Women",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=300"
//   },
//   {
//     "id": 72,
//     "name": "Pleated Midi Skirt",
//     "category": "Women",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300"
//   },
//   {
//     "id": 73,
//     "name": "Off-Shoulder Top",
//     "category": "Women",
//     "price": 32.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=300"
//   },
//   {
//     "id": 74,
//     "name": "Faux Fur Coat",
//     "category": "Women",
//     "price": 95.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=300"
//   },
//   {
//     "id": 75,
//     "name": "Distressed Denim Shorts",
//     "category": "Women",
//     "price": 30.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=300"
//   },
//   {
//     "id": 76,
//     "name": "Kimono Cardigan",
//     "category": "Women",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?w=300"
//   },
//   {
//     "id": 77,
//     "name": "Bodycon Dress",
//     "category": "Women",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1549490349-8643362247b5?w=300"
//   },
//   {
//     "id": 78,
//     "name": "Capri Pants",
//     "category": "Women",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=300"
//   },
//   {
//     "id": 79,
//     "name": "Chiffon Blouse",
//     "category": "Women",
//     "price": 38.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=300"
//   },
//   {
//     "id": 80,
//     "name": "Strapless Jumpsuit",
//     "category": "Women",
//     "price": 60.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=300"
//   },
//   {
//     "id": 81,
//     "name": "Bucket Hat",
//     "category": "Accessories",
//     "price": 22.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1566421966482-ad8076104d8e?w=300"
//   },
//   {
//     "id": 82,
//     "name": "Silk Tie",
//     "category": "Accessories",
//     "price": 30.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=300"
//   },
//   {
//     "id": 83,
//     "name": "Leather Gloves",
//     "category": "Accessories",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1516083692305-6548766158f9?w=300"
//   },
//   {
//     "id": 84,
//     "name": "Crossbody Bag",
//     "category": "Accessories",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=300"
//   },
//   {
//     "id": 85,
//     "name": "Straw Hat",
//     "category": "Accessories",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=300"
//   },
//   {
//     "id": 86,
//     "name": "Bow Tie",
//     "category": "Accessories",
//     "price": 18.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1598532163257-52d3eb04184c?w=300"
//   },
//   {
//     "id": 87,
//     "name": "Statement Necklace",
//     "category": "Accessories",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?w=300"
//   },
//   {
//     "id": 88,
//     "name": "Duffel Bag",
//     "category": "Accessories",
//     "price": 65.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
//   },
//   {
//     "id": 89,
//     "name": "Smart Watch Strap",
//     "category": "Accessories",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=300"
//   },
//   {
//     "id": 90,
//     "name": "Cufflinks",
//     "category": "Accessories",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1617255167098-b95cb55c3c0f?w=300"
//   },
//   {
//     "id": 91,
//     "name": "Platform Sandals",
//     "category": "Footwear",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300"
//   },
//   {
//     "id": 92,
//     "name": "Cowboy Boots",
//     "category": "Footwear",
//     "price": 110.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1559419614-22b036cb2d2c?w=300"
//   },
//   {
//     "id": 93,
//     "name": "Moccasins",
//     "category": "Footwear",
//     "price": 60.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=300"
//   },
//   {
//     "id": 94,
//     "name": "Rain Boots",
//     "category": "Footwear",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=300"
//   },
//   {
//     "id": 95,
//     "name": "Ballet Flats",
//     "category": "Footwear",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=300"
//   },
//   {
//     "id": 96,
//     "name": "Wedge Heels",
//     "category": "Footwear",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=300"
//   },
//   {
//     "id": 97,
//     "name": "Snow Boots",
//     "category": "Footwear",
//     "price": 95.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1542840411-dc1945532292?w=300"
//   },
//   {
//     "id": 98,
//     "name": "Flip Flops",
//     "category": "Footwear",
//     "price": 15.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.1,
//     "image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300"
//   },
//   {
//     "id": 99,
//     "name": "Trail Running Shoes",
//     "category": "Footwear",
//     "price": 90.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
//   },
//   {
//     "id": 100,
//     "name": "Skate Shoes",
//     "category": "Footwear",
//     "price": 65.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300"
//   },
//   {
//     "id": 101,
//     "name": "Utility Vest",
//     "category": "Men",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=300"
//   },
//   {
//     "id": 102,
//     "name": "Henley T-Shirt",
//     "category": "Men",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300"
//   },
//   {
//     "id": 103,
//     "name": "Peacoat",
//     "category": "Men",
//     "price": 120.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=300"
//   },
//   {
//     "id": 104,
//     "name": "Relaxed Fit Jeans",
//     "category": "Men",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=300"
//   },
//   {
//     "id": 105,
//     "name": "Short Sleeve Button-Up",
//     "category": "Men",
//     "price": 30.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300"
//   },
//   {
//     "id": 106,
//     "name": "Trench Coat",
//     "category": "Men",
//     "price": 130.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1559526323-cb2f2fe2591b?w=300"
//   },
//   {
//     "id": 107,
//     "name": "Gym Tank Top",
//     "category": "Men",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300"
//   },
//   {
//     "id": 108,
//     "name": "Knit Polo",
//     "category": "Men",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1625910515337-f2715615d18d?w=300"
//   },
//   {
//     "id": 109,
//     "name": "Overalls",
//     "category": "Men",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=300"
//   },
//   {
//     "id": 110,
//     "name": "Rain Jacket",
//     "category": "Men",
//     "price": 70.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1621609764095-b32bbe35cf3a?w=300"
//   },
//   {
//     "id": 111,
//     "name": "Wrap Skirt",
//     "category": "Women",
//     "price": 38.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300"
//   },
//   {
//     "id": 112,
//     "name": "Boho Maxi Dress",
//     "category": "Women",
//     "price": 65.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300"
//   },
//   {
//     "id": 113,
//     "name": "Cowl Neck Top",
//     "category": "Women",
//     "price": 28.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1551163943-3f6a29e3945f?w=300"
//   },
//   {
//     "id": 114,
//     "name": "Vegan Leather Jacket",
//     "category": "Women",
//     "price": 80.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1551028919-ac7675cf5c63?w=300"
//   },
//   {
//     "id": 115,
//     "name": "Cutout Swimsuit",
//     "category": "Women",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1575467678930-c70598a3a5d3?w=300"
//   },
//   {
//     "id": 116,
//     "name": "Palazzo Pants",
//     "category": "Women",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"
//   },
//   {
//     "id": 117,
//     "name": "Ruffle Blouse",
//     "category": "Women",
//     "price": 34.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=300"
//   },
//   {
//     "id": 118,
//     "name": "Sheath Dress",
//     "category": "Women",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300"
//   },
//   {
//     "id": 119,
//     "name": "Bralette",
//     "category": "Women",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1571945153262-854562b30f78?w=300"
//   },
//   {
//     "id": 120,
//     "name": "Poncho",
//     "category": "Women",
//     "price": 42.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1582234509503-45f8f3c7885b?w=300"
//   },
//   {
//     "id": 121,
//     "name": "Fedora Hat",
//     "category": "Accessories",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?w=300"
//   },
//   {
//     "id": 122,
//     "name": "Chain Belt",
//     "category": "Accessories",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?w=300"
//   },
//   {
//     "id": 123,
//     "name": "Cat Eye Sunglasses",
//     "category": "Accessories",
//     "price": 15.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300"
//   },
//   {
//     "id": 124,
//     "name": "Infinity Scarf",
//     "category": "Accessories",
//     "price": 22.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1605763240004-7e93b172d754?w=300"
//   },
//   {
//     "id": 125,
//     "name": "Satchel Bag",
//     "category": "Accessories",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=300"
//   },
//   {
//     "id": 126,
//     "name": "Knee High Socks",
//     "category": "Accessories",
//     "price": 10.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=300"
//   },
//   {
//     "id": 127,
//     "name": "Digital Watch",
//     "category": "Accessories",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300"
//   },
//   {
//     "id": 128,
//     "name": "Visor",
//     "category": "Accessories",
//     "price": 18.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.1,
//     "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300"
//   },
//   {
//     "id": 129,
//     "name": "Fanny Pack",
//     "category": "Accessories",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=300"
//   },
//   {
//     "id": 130,
//     "name": "Hair Headband",
//     "category": "Accessories",
//     "price": 12.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1599818816694-a957d59b21f9?w=300"
//   },
//   {
//     "id": 131,
//     "name": "Chunky Sneakers",
//     "category": "Footwear",
//     "price": 70.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300"
//   },
//   {
//     "id": 132,
//     "name": "Derby Shoes",
//     "category": "Footwear",
//     "price": 95.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=300"
//   },
//   {
//     "id": 133,
//     "name": "Combat Boots",
//     "category": "Footwear",
//     "price": 85.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=300"
//   },
//   {
//     "id": 134,
//     "name": "Clogs",
//     "category": "Footwear",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300"
//   },
//   {
//     "id": 135,
//     "name": "Low-Top Sneakers",
//     "category": "Footwear",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300"
//   },
//   {
//     "id": 136,
//     "name": "Desert Boots",
//     "category": "Footwear",
//     "price": 80.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=300"
//   },
//   {
//     "id": 137,
//     "name": "Kitten Heels",
//     "category": "Footwear",
//     "price": 60.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300"
//   },
//   {
//     "id": 138,
//     "name": "Boat Shoes",
//     "category": "Footwear",
//     "price": 70.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300"
//   },
//   {
//     "id": 139,
//     "name": "Steel Toe Boots",
//     "category": "Footwear",
//     "price": 100.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1620138546344-7b2c38516edf?w=300"
//   },
//   {
//     "id": 140,
//     "name": "Indoor Slippers",
//     "category": "Footwear",
//     "price": 18.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1579295597333-130f3a4cf17f?w=300"
//   },
//   {
//     "id": 141,
//     "name": "Graphic Hoodie",
//     "category": "Men",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300"
//   },
//   {
//     "id": 142,
//     "name": "Distressed Jeans",
//     "category": "Men",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300"
//   },
//   {
//     "id": 143,
//     "name": "Varsity Jacket",
//     "category": "Men",
//     "price": 90.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1551028919-ac7675cf5c63?w=300"
//   },
//   {
//     "id": 144,
//     "name": "Long Sleeve Polo",
//     "category": "Men",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1625910515337-f2715615d18d?w=300"
//   },
//   {
//     "id": 145,
//     "name": "Chino Pants",
//     "category": "Men",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300"
//   },
//   {
//     "id": 146,
//     "name": "Compression Shirt",
//     "category": "Men",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300"
//   },
//   {
//     "id": 147,
//     "name": "Quilted Jacket",
//     "category": "Men",
//     "price": 75.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300"
//   },
//   {
//     "id": 148,
//     "name": "Tank Top",
//     "category": "Men",
//     "price": 15.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=300"
//   },
//   {
//     "id": 149,
//     "name": "Joggers",
//     "category": "Men",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1552160793-cb296225d7e5?w=300"
//   },
//   {
//     "id": 150,
//     "name": "Formal Vest",
//     "category": "Men",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300"
//   },
//   {
//     "id": 151,
//     "name": "Tiered Skirt",
//     "category": "Women",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300"
//   },
//   {
//     "id": 152,
//     "name": "Halter Neck Top",
//     "category": "Women",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=300"
//   },
//   {
//     "id": 153,
//     "name": "Sherpa Jacket",
//     "category": "Women",
//     "price": 65.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=300"
//   },
//   {
//     "id": 154,
//     "name": "Straight Leg Jeans",
//     "category": "Women",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1586525198428-225f6f12cff5?w=300"
//   },
//   {
//     "id": 155,
//     "name": "Tunic Dress",
//     "category": "Women",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1605763240004-7e93b172d754?w=300"
//   },
//   {
//     "id": 156,
//     "name": "Peplum Top",
//     "category": "Women",
//     "price": 30.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=300"
//   },
//   {
//     "id": 157,
//     "name": "Culottes",
//     "category": "Women",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=300"
//   },
//   {
//     "id": 158,
//     "name": "Mesh Top",
//     "category": "Women",
//     "price": 22.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=300"
//   },
//   {
//     "id": 159,
//     "name": "Bomber Jacket",
//     "category": "Women",
//     "price": 60.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?w=300"
//   },
//   {
//     "id": 160,
//     "name": "Sundress",
//     "category": "Women",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300"
//   },
//   {
//     "id": 161,
//     "name": "Newsboy Cap",
//     "category": "Accessories",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?w=300"
//   },
//   {
//     "id": 162,
//     "name": "Suspender",
//     "category": "Accessories",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300"
//   },
//   {
//     "id": 163,
//     "name": "Wayfarer Sunglasses",
//     "category": "Accessories",
//     "price": 100.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300"
//   },
//   {
//     "id": 164,
//     "name": "Pashmina Shawl",
//     "category": "Accessories",
//     "price": 30.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1520908615049-13c487483196?w=300"
//   },
//   {
//     "id": 165,
//     "name": "Messenger Bag",
//     "category": "Accessories",
//     "price": 60.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
//   },
//   {
//     "id": 166,
//     "name": "Thermal Socks",
//     "category": "Accessories",
//     "price": 15.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=300"
//   },
//   {
//     "id": 167,
//     "name": "Pocket Watch",
//     "category": "Accessories",
//     "price": 80.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300"
//   },
//   {
//     "id": 168,
//     "name": "Trucker Hat",
//     "category": "Accessories",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300"
//   },
//   {
//     "id": 169,
//     "name": "Clutch Bag",
//     "category": "Accessories",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=300"
//   },
//   {
//     "id": 170,
//     "name": "Tie Clip",
//     "category": "Accessories",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1617255167098-b95cb55c3c0f?w=300"
//   },
//   {
//     "id": 171,
//     "name": "Court Shoes",
//     "category": "Footwear",
//     "price": 65.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300"
//   },
//   {
//     "id": 172,
//     "name": "Work Boots",
//     "category": "Footwear",
//     "price": 115.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1620138546344-7b2c38516edf?w=300"
//   },
//   {
//     "id": 173,
//     "name": "Driving Shoes",
//     "category": "Footwear",
//     "price": 75.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=300"
//   },
//   {
//     "id": 174,
//     "name": "Gladiator Sandals",
//     "category": "Footwear",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300"
//   },
//   {
//     "id": 175,
//     "name": "Canvas Sneakers",
//     "category": "Footwear",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300"
//   },
//   {
//     "id": 176,
//     "name": "Chukka Boots",
//     "category": "Footwear",
//     "price": 85.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=300"
//   },
//   {
//     "id": 177,
//     "name": "Stiletto Heels",
//     "category": "Footwear",
//     "price": 80.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300"
//   },
//   {
//     "id": 178,
//     "name": "Walking Shoes",
//     "category": "Footwear",
//     "price": 60.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
//   },
//   {
//     "id": 179,
//     "name": "Duck Boots",
//     "category": "Footwear",
//     "price": 95.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=300"
//   },
//   {
//     "id": 180,
//     "name": "Pool Slides",
//     "category": "Footwear",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.1,
//     "image": "https://images.unsplash.com/photo-1579295597333-130f3a4cf17f?w=300"
//   },
//   {
//     "id": 181,
//     "name": "Biker Shorts",
//     "category": "Women",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=300"
//   },
//   {
//     "id": 182,
//     "name": "Corset Top",
//     "category": "Women",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=300"
//   },
//   {
//     "id": 183,
//     "name": "Bootcut Jeans",
//     "category": "Women",
//     "price": 50.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300"
//   },
//   {
//     "id": 184,
//     "name": "Shirt Dress",
//     "category": "Women",
//     "price": 55.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300"
//   },
//   {
//     "id": 185,
//     "name": "Pinafore Dress",
//     "category": "Women",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": false,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300"
//   },
//   {
//     "id": 186,
//     "name": "Crop Top",
//     "category": "Women",
//     "price": 18.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=300"
//   },
//   {
//     "id": 187,
//     "name": "Tapered Trousers",
//     "category": "Women",
//     "price": 40.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=300"
//   },
//   {
//     "id": 188,
//     "name": "Asymmetric Skirt",
//     "category": "Women",
//     "price": 35.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1582142839970-2b9e04b60f65?w=300"
//   },
//   {
//     "id": 189,
//     "name": "Velvet Blazer",
//     "category": "Women",
//     "price": 85.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.7,
//     "image": "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=300"
//   },
//   {
//     "id": 190,
//     "name": "Lace Bodysuit",
//     "category": "Women",
//     "price": 30.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1571945153262-854562b30f78?w=300"
//   },
//   {
//     "id": 191,
//     "name": "Panama Hat",
//     "category": "Accessories",
//     "price": 45.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.6,
//     "image": "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=300"
//   },
//   {
//     "id": 192,
//     "name": "Silk Pocket Square",
//     "category": "Accessories",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300"
//   },
//   {
//     "id": 193,
//     "name": "Round Sunglasses",
//     "category": "Accessories",
//     "price": 30.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300"
//   },
//   {
//     "id": 194,
//     "name": "Winter Gloves",
//     "category": "Accessories",
//     "price": 25.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.3,
//     "image": "https://images.unsplash.com/photo-1516083692305-6548766158f9?w=300"
//   },
//   {
//     "id": 195,
//     "name": "Weekender Bag",
//     "category": "Accessories",
//     "price": 90.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.8,
//     "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
//   },
//   {
//     "id": 196,
//     "name": "Sport Socks",
//     "category": "Accessories",
//     "price": 12.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.2,
//     "image": "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=300"
//   },
//   {
//     "id": 197,
//     "name": "Dress Watch",
//     "category": "Accessories",
//     "price": 120.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.9,
//     "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300"
//   },
//   {
//     "id": 198,
//     "name": "Beret",
//     "category": "Accessories",
//     "price": 22.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.4,
//     "image": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=300"
//   },
//   {
//     "id": 199,
//     "name": "Shopper Bag",
//     "category": "Accessories",
//     "price": 15.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.1,
//     "image": "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=300"
//   },
//   {
//     "id": 200,
//     "name": "Running Cap",
//     "category": "Accessories",
//     "price": 20.00,
//     "currency": "USD",
//     "inStock": true,
//     "rating": 4.5,
//     "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300"
//   }
// ]
  

// export default products;




const products = [
{
"id": 1,
"name": "Classic White Tee",
"category": "Men",
"price": 19.99,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300"
},
{
"id": 2,
"name": "Slim Fit Denim Jeans",
"category": "Men",
"price": 49.99,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=300"
},
{
"id": 3,
"name": "Leather Biker Jacket",
"category": "Men",
"price": 129.99,
"currency": "USD",
"inStock": false,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1551028919-ac7675cf5c63?w=300"
},
{
"id": 4,
"name": "Crew Neck Sweater",
"category": "Men",
"price": 39.99,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=300"
},
{
"id": 5,
"name": "Casual Chino Shorts",
"category": "Men",
"price": 29.99,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300"
},
{
"id": 6,
"name": "Oxford Button-Down Shirt",
"category": "Men",
"price": 45.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300"
},
{
"id": 7,
"name": "Puffer Vest",
"category": "Men",
"price": 59.99,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300"
},
{
"id": 8,
"name": "Graphic Print T-Shirt",
"category": "Men",
"price": 24.99,
"currency": "USD",
"inStock": true,
"rating": 4.1,
"image": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300"
},
{
"id": 9,
"name": "Formal Trousers",
"category": "Men",
"price": 55.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300"
},
{
"id": 10,
"name": "Cargo Pants",
"category": "Men",
"price": 42.99,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1517445312882-6617dd252c91?w=300"
},
{
"id": 11,
"name": "Running Hoodie",
"category": "Men",
"price": 34.99,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300"
},
{
"id": 12,
"name": "Plaid Flannel Shirt",
"category": "Men",
"price": 32.99,
"currency": "USD",
"inStock": false,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=300"
},
{
"id": 13,
"name": "Denim Jacket",
"category": "Men",
"price": 65.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=300"
},
{
"id": 14,
"name": "Basic Polo Shirt",
"category": "Men",
"price": 22.99,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1625910515337-f2715615d18d?w=300"
},
{
"id": 15,
"name": "Wool Blend Coat",
"category": "Men",
"price": 149.99,
"currency": "USD",
"inStock": true,
"rating": 4.9,
"image": "https://images.unsplash.com/photo-1512353087810-25dfcd100962?w=300"
},
{
"id": 16,
"name": "Activewear Shorts",
"category": "Men",
"price": 18.99,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1617366373801-6c4a63583279?w=300"
},
{
"id": 17,
"name": "Striped Cotton Shirt",
"category": "Men",
"price": 38.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=300"
},
{
"id": 18,
"name": "V-Neck Cardigan",
"category": "Men",
"price": 44.99,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1589465885857-44ed452a84e3?w=300"
},
{
"id": 19,
"name": "Linen Summer Pants",
"category": "Men",
"price": 39.99,
"currency": "USD",
"inStock": false,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"
},
{
"id": 20,
"name": "Heavyweight Hoodie",
"category": "Men",
"price": 54.99,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300"
},
{
"id": 21,
"name": "Floral Summer Dress",
"category": "Women",
"price": 49.99,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300"
},
{
"id": 22,
"name": "High-Waist Skinny Jeans",
"category": "Women",
"price": 45.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300"
},
{
"id": 23,
"name": "Cropped Knit Sweater",
"category": "Women",
"price": 34.99,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=300"
},
{
"id": 24,
"name": "Silk Blouse",
"category": "Women",
"price": 69.99,
"currency": "USD",
"inStock": false,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=300"
},
{
"id": 25,
"name": "Maxi Skirt",
"category": "Women",
"price": 39.99,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300"
},
{
"id": 26,
"name": "Oversized Denim Jacket",
"category": "Women",
"price": 59.99,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?w=300"
},
{
"id": 27,
"name": "Athletic Leggings",
"category": "Women",
"price": 29.99,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=300"
},
{
"id": 28,
"name": "Cocktail Party Dress",
"category": "Women",
"price": 89.99,
"currency": "USD",
"inStock": true,
"rating": 4.9,
"image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300"
},
{
"id": 29,
"name": "Cozy Cardigan",
"category": "Women",
"price": 42.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1624460773099-da1803730704?w=300"
},
{
"id": 30,
"name": "Leather Mini Skirt",
"category": "Women",
"price": 49.99,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1582142327529-fa3c28a2a5e1?w=300"
},
{
"id": 31,
"name": "Basic Cotton Tank Top",
"category": "Women",
"price": 14.99,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=300"
},
{
"id": 32,
"name": "Formal Blazer",
"category": "Women",
"price": 79.99,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=300"
},
{
"id": 33,
"name": "Wide-Leg Trousers",
"category": "Women",
"price": 54.99,
"currency": "USD",
"inStock": false,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=300"
},
{
"id": 34,
"name": "Sports Bra",
"category": "Women",
"price": 24.99,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1571945153262-854562b30f78?w=300"
},
{
"id": 35,
"name": "Bohemian Tunic",
"category": "Women",
"price": 38.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1605763240004-7e93b172d754?w=300"
},
{
"id": 36,
"name": "Turtle Neck Sweater",
"category": "Women",
"price": 36.99,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=300"
},
{
"id": 37,
"name": "Pencil Skirt",
"category": "Women",
"price": 32.99,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1582142839970-2b9e04b60f65?w=300"
},
{
"id": 38,
"name": "Satin Slip Dress",
"category": "Women",
"price": 59.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1596627195652-329e378f9ee1?w=300"
},
{
"id": 39,
"name": "Mom Jeans",
"category": "Women",
"price": 48.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1586525198428-225f6f12cff5?w=300"
},
{
"id": 40,
"name": "Raincoat",
"category": "Women",
"price": 65.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=300"
},
{
"id": 41,
"name": "Snapback Cap",
"category": "Men",
"price": 24.99,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300"
},
{
"id": 42,
"name": "Leather Belt",
"category": "Men",
"price": 34.99,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=300"
},
{
"id": 43,
"name": "Aviator Sunglasses",
"category": "Men",
"price": 119.99,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300"
},
{
"id": 44,
"name": "Wool Scarf",
"category": "Men",
"price": 29.99,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1520908615049-13c487483196?w=300"
},
{
"id": 45,
"name": "Canvas Backpack",
"category": "Men",
"price": 54.99,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
},
{
"id": 46,
"name": "Ankle Socks (3-Pack)",
"category": "Women",
"price": 12.99,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=300"
},
{
"id": 47,
"name": "Classic Wristwatch",
"category": "Men",
"price": 149.99,
"currency": "USD",
"inStock": true,
"rating": 4.9,
"image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300"
},
{
"id": 48,
"name": "Beanie Hat",
"category": "Men",
"price": 19.99,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=300"
},
{
"id": 49,
"name": "Tote Bag",
"category": "Women",
"price": 24.99,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=300"
},
{
"id": 50,
"name": "Running Shoes",
"category": "Men",
"price": 89.99,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
},
{
"id": 51,
"name": "Leather Loafers",
"category": "Men",
"price": 110.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=300"
},
{
"id": 52,
"name": "Chelsea Boots",
"category": "Men",
"price": 135.00,
"currency": "USD",
"inStock": false,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=300"
},
{
"id": 53,
"name": "Slip-On Sandals",
"category": "Men",
"price": 29.99,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300"
},
{
"id": 54,
"name": "High-Top Sneakers",
"category": "Men",
"price": 75.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300"
},
{
"id": 55,
"name": "Hiking Boots",
"category": "Men",
"price": 120.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1620138546344-7b2c38516edf?w=300"
},
{
"id": 56,
"name": "Heels",
"category": "Women",
"price": 69.99,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300"
},
{
"id": 57,
"name": "Espadrilles",
"category": "Women",
"price": 45.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300"
},
{
"id": 58,
"name": "Winter Boots",
"category": "Men",
"price": 140.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1517228708729-1b918659d164?w=300"
},
{
"id": 59,
"name": "Slide Slippers",
"category": "Men",
"price": 19.99,
"currency": "USD",
"inStock": true,
"rating": 4.1,
"image": "https://images.unsplash.com/photo-1579295597333-130f3a4cf17f?w=300"
},
{
"id": 60,
"name": "Oxford Shoes",
"category": "Men",
"price": 105.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=300"
},
{
"id": 61,
"name": "Fleece Jacket",
"category": "Men",
"price": 49.99,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=300"
},
{
"id": 62,
"name": "Tracksuit Bottoms",
"category": "Men",
"price": 35.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1552160793-cb296225d7e5?w=300"
},
{
"id": 63,
"name": "Corduroy Shirt",
"category": "Men",
"price": 42.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=300"
},
{
"id": 64,
"name": "Baseball Jersey",
"category": "Men",
"price": 55.00,
"currency": "USD",
"inStock": false,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=300"
},
{
"id": 65,
"name": "Windbreaker",
"category": "Men",
"price": 60.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1520975661595-6453be3f7070?w=300"
},
{
"id": 66,
"name": "Suit Jacket",
"category": "Men",
"price": 150.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1594938298603-c8148c47e356?w=300"
},
{
"id": 67,
"name": "Waistcoat",
"category": "Men",
"price": 45.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300"
},
{
"id": 68,
"name": "Long Sleeve Henley",
"category": "Men",
"price": 28.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=300"
},
{
"id": 69,
"name": "Board Shorts",
"category": "Men",
"price": 25.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1531306352992-0b89ebc9b881?w=300"
},
{
"id": 70,
"name": "Thermal Undershirt",
"category": "Men",
"price": 18.00,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300"
},
{
"id": 71,
"name": "Wrap Dress",
"category": "Women",
"price": 55.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=300"
},
{
"id": 72,
"name": "Pleated Midi Skirt",
"category": "Women",
"price": 40.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300"
},
{
"id": 73,
"name": "Off-Shoulder Top",
"category": "Women",
"price": 32.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=300"
},
{
"id": 74,
"name": "Faux Fur Coat",
"category": "Women",
"price": 95.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=300"
},
{
"id": 75,
"name": "Distressed Denim Shorts",
"category": "Women",
"price": 30.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=300"
},
{
"id": 76,
"name": "Kimono Cardigan",
"category": "Women",
"price": 45.00,
"currency": "USD",
"inStock": false,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?w=300"
},
{
"id": 77,
"name": "Bodycon Dress",
"category": "Women",
"price": 50.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1549490349-8643362247b5?w=300"
},
{
"id": 78,
"name": "Capri Pants",
"category": "Women",
"price": 35.00,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=300"
},
{
"id": 79,
"name": "Chiffon Blouse",
"category": "Women",
"price": 38.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=300"
},
{
"id": 80,
"name": "Strapless Jumpsuit",
"category": "Women",
"price": 60.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=300"
},
{
"id": 81,
"name": "Bucket Hat",
"category": "Women",
"price": 22.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1566421966482-ad8076104d8e?w=300"
},
{
"id": 82,
"name": "Silk Tie",
"category": "Men",
"price": 30.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=300"
},
{
"id": 83,
"name": "Leather Gloves",
"category": "Men",
"price": 40.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1516083692305-6548766158f9?w=300"
},
{
"id": 84,
"name": "Crossbody Bag",
"category": "Women",
"price": 55.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=300"
},
{
"id": 85,
"name": "Straw Hat",
"category": "Women",
"price": 25.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=300"
},
{
"id": 86,
"name": "Bow Tie",
"category": "Men",
"price": 18.00,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1598532163257-52d3eb04184c?w=300"
},
{
"id": 87,
"name": "Statement Necklace",
"category": "Women",
"price": 35.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?w=300"
},
{
"id": 88,
"name": "Duffel Bag",
"category": "Men",
"price": 65.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
},
{
"id": 89,
"name": "Smart Watch Strap",
"category": "Men",
"price": 20.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=300"
},
{
"id": 90,
"name": "Cufflinks",
"category": "Men",
"price": 45.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1617255167098-b95cb55c3c0f?w=300"
},
{
"id": 91,
"name": "Platform Sandals",
"category": "Women",
"price": 50.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300"
},
{
"id": 92,
"name": "Cowboy Boots",
"category": "Men",
"price": 110.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1559419614-22b036cb2d2c?w=300"
},
{
"id": 93,
"name": "Moccasins",
"category": "Men",
"price": 60.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=300"
},
{
"id": 94,
"name": "Rain Boots",
"category": "Women",
"price": 45.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=300"
},
{
"id": 95,
"name": "Ballet Flats",
"category": "Women",
"price": 35.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=300"
},
{
"id": 96,
"name": "Wedge Heels",
"category": "Women",
"price": 55.00,
"currency": "USD",
"inStock": false,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=300"
},
{
"id": 97,
"name": "Snow Boots",
"category": "Women",
"price": 95.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1542840411-dc1945532292?w=300"
},
{
"id": 98,
"name": "Flip Flops",
"category": "Men",
"price": 15.00,
"currency": "USD",
"inStock": true,
"rating": 4.1,
"image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300"
},
{
"id": 99,
"name": "Trail Running Shoes",
"category": "Men",
"price": 90.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
},

{
"id": 100,
"name": "Cotton Graphic T-Shirt",
"category": "Kids",
"price": 15.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1519238263496-65260f3e261f?w=300"
},
{
"id": 101,
"name": "Denim Overalls",
"category": "Kids",
"price": 35.50,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=300"
},
{
"id": 102,
"name": "Light-up Velcro Sneakers",
"category": "Kids",
"price": 42.00,
"currency": "USD",
"inStock": true,
"rating": 4.9,
"image": "https://images.unsplash.com/photo-1514989940723-e8e4cf4f52d7?w=300"
},
{
"id": 103,
"name": "Floral Summer Dress",
"category": "Kids",
"price": 28.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1512909481869-0eaa1e9817ba?w=300"
},
{
"id": 104,
"name": "Fleece Hoodie",
"category": "Kids",
"price": 25.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=300"
},
{
"id": 105,
"name": "Rain Boots (Yellow)",
"category": "Kids",
"price": 30.00,
"currency": "USD",
"inStock": false,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1533561052604-c3be690161a0?w=300"
},
{
"id": 106,
"name": "Puffer Jacket",
"category": "Kids",
"price": 55.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1526431980388-15d81c295799?w=300"
},
{
"id": 107,
"name": "Cargo Shorts",
"category": "Kids",
"price": 20.00,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1473445361085-b5a63401fa72?w=300"
},
{
"id": 108,
"name": "Unicorn Pajama Set",
"category": "Kids",
"price": 22.50,
"currency": "USD",
"inStock": true,
"rating": 4.9,
"image": "https://images.unsplash.com/photo-1541585437707-b36340263309?w=300"
},
{
"id": 109,
"name": "Striped Polo Shirt",
"category": "Kids",
"price": 18.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1519238263496-65260f3e261f?w=300"
},
{
"id": 110,
"name": "School Backpack",
"category": "Kids",
"price": 40.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1588072432836-e10032774350?w=300"
},
{
"id": 111,
"name": "Baseball Cap",
"category": "Kids",
"price": 12.00,
"currency": "USD",
"inStock": true,
"rating": 4.1,
"image": "https://images.unsplash.com/photo-1558485292-9659b7498f3b?w=300"
},
{
"id": 112,
"name": "Knitted Winter Hat",
"category": "Kids",
"price": 16.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1541018698-c67d1303848b?w=300"
},
{
"id": 113,
"name": "Running Shoes",
"category": "Kids",
"price": 48.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1514989940723-e8e4cf4f52d7?w=300"
},
{
"id": 114,
"name": "Leggings (Pack of 3)",
"category": "Kids",
"price": 24.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1502307100811-6bdc0981a85b?w=300"
},
{
"id": 115,
"name": "Tutu Skirt",
"category": "Kids",
"price": 19.99,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300"
},
{
"id": 116,
"name": "Swim Trunks",
"category": "Kids",
"price": 17.50,
"currency": "USD",
"inStock": false,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=300"
},
{
"id": 117,
"name": "One-Piece Swimsuit",
"category": "Kids",
"price": 19.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=300"
},
{
"id": 118,
"name": "Jogger Pants",
"category": "Kids",
"price": 22.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=300"
},
{
"id": 119,
"name": "Dress Sandals",
"category": "Kids",
"price": 29.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1465565355325-a1312523cb11?w=300"
},
{
"id": 120,
"name": "Waterproof Watch",
"category": "Kids",
"price": 32.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300"
},
{
"id": 121,
"name": "Superhero Cape & Mask",
"category": "Kids",
"price": 14.99,
"currency": "USD",
"inStock": true,
"rating": 4.9,
"image": "https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?w=300"
},
{
"id": 122,
"name": "Kids Sunglasses",
"category": "Kids",
"price": 9.00,
"currency": "USD",
"inStock": true,
"rating": 4.0,
"image": "https://images.unsplash.com/photo-1514352749400-f6b0f1a9426f?w=300"
},
{
"id": 123,
"name": "Soccer Cleats",
"category": "Kids",
"price": 38.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=300"
},
{
"id": 124,
"name": "School Uniform Shirt",
"category": "Kids",
"price": 16.50,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1588731238444-18fa5f346e38?w=300"
},
{
"id": 125,
"name": "Pleated Skirt",
"category": "Kids",
"price": 18.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1621452773781-0f992ed03591?w=300"
},
{
"id": 126,
"name": "Dinosaur Socks (5-Pack)",
"category": "Kids",
"price": 11.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1555009367-61caf20c854c?w=300"
},
{
"id": 127,
"name": "Winter Gloves",
"category": "Kids",
"price": 13.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300"
},
{
"id": 128,
"name": "Denim Jacket",
"category": "Kids",
"price": 40.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1519238805615-568eb2271871?w=300"
},
{
"id": 129,
"name": "Casual Slip-ons",
"category": "Kids",
"price": 26.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=300"
},
{
"id": 130,
"name": "Button-Down Shirt",
"category": "Kids",
"price": 24.50,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=300"
},
{
"id": 131,
"name": "Sweatpants",
"category": "Kids",
"price": 19.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=300"
},
{
"id": 132,
"name": "Baby Onesie",
"category": "Kids",
"price": 12.50,
"currency": "USD",
"inStock": true,
"rating": 4.9,
"image": "https://images.unsplash.com/photo-1522771753035-10a637841582?w=300"
},
{
"id": 133,
"name": "Corduroy Pants",
"category": "Kids",
"price": 28.00,
"currency": "USD",
"inStock": false,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1571216682042-a89e92553caa?w=300"
},
{
"id": 134,
"name": "Formal Vest",
"category": "Kids",
"price": 22.00,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=300"
},
{
"id": 135,
"name": "Party Dress",
"category": "Kids",
"price": 45.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300"
},
{
"id": 136,
"name": "Wool Sweater",
"category": "Kids",
"price": 34.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=300"
},
{
"id": 137,
"name": "Activewear Set",
"category": "Kids",
"price": 36.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?w=300"
},
{
"id": 138,
"name": "Canvas Shoes",
"category": "Kids",
"price": 25.00,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=300"
},
{
"id": 139,
"name": "Bath Robe",
"category": "Kids",
"price": 21.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1560506840-a51081e3f888?w=300"
},
{
"id": 140,
"name": "Slippers",
"category": "Kids",
"price": 14.00,
"currency": "USD",
"inStock": true,
"rating": 4.3,
"image": "https://images.unsplash.com/photo-1572584565185-1b290a86dc8f?w=300"
},
{
"id": 141,
"name": "Sun Hat",
"category": "Kids",
"price": 10.00,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1534030347209-467a5b0dd3f9?w=300"
},
{
"id": 142,
"name": "Leather Belt",
"category": "Kids",
"price": 15.00,
"currency": "USD",
"inStock": true,
"rating": 4.1,
"image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=300"
},
{
"id": 143,
"name": "Thermal Underwear Set",
"category": "Kids",
"price": 27.00,
"currency": "USD",
"inStock": true,
"rating": 4.6,
"image": "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=300"
},
{
"id": 144,
"name": "Track Jacket",
"category": "Kids",
"price": 33.00,
"currency": "USD",
"inStock": true,
"rating": 4.5,
"image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300"
},
{
"id": 145,
"name": "Scarf",
"category": "Kids",
"price": 12.00,
"currency": "USD",
"inStock": true,
"rating": 4.2,
"image": "https://images.unsplash.com/photo-1601053748239-a9a30268153c?w=300"
},
{
"id": 146,
"name": "Bow Tie",
"category": "Kids",
"price": 9.50,
"currency": "USD",
"inStock": true,
"rating": 4.4,
"image": "https://images.unsplash.com/photo-1596700683017-5645f6534571?w=300"
},
{
"id": 147,
"name": "High Top Sneakers",
"category": "Kids",
"price": 44.00,
"currency": "USD",
"inStock": true,
"rating": 4.8,
"image": "https://images.unsplash.com/photo-1520256788229-d4640c639e4b?w=300"
},
{
"id": 148,
"name": "Winter Boots",
"category": "Kids",
"price": 50.00,
"currency": "USD",
"inStock": true,
"rating": 4.7,
"image": "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=300"
},
{
"id": 149,
"name": "Flip Flops",
"category": "Kids",
"price": 8.00,
"currency": "USD",
"inStock": true,
"rating": 4.0,
"image": "https://images.unsplash.com/photo-1576678224535-9003889650b0?w=300"
}
]


export default products;