/**
 * Harisree Musicals shop catalogue, carried over from the original /products page.
 *
 * VERIFY BEFORE GO-LIVE
 *  - rating / reviews: not known to come from real, collected reviews. They stay hidden
 *    until RATINGS_VERIFIED is set to true (see src/pages/Products/Products.jsx).
 *  - price, originalPrice, discount: confirm current prices.
 *  - Product photos marked `external` are hotlinked from other stores. Replace with own photos.
 *  - Products with `photo` show a generic academy photo (the old image URL returned 404).
 *    Replace with a real photo of the product.
 */
export const RATINGS_VERIFIED = false;

export const WHATSAPP_SHOP_NUMBER = "919744547790";

/** Local photo shown when a product image fails to load. */
export const CATEGORY_PHOTO = {
  Guitars: "guitar2", Violins: "violin", Percussion: "drums", Keyboards: "piano",
  "String Instruments": "guitar", "Wind Instruments": "violin2", Accessories: "mic",
};

export const PRODUCTS = [
  { id: 1, name: "Yamaha F280 Acoustic Guitar", category: "Guitars", price: "₹7,690", originalPrice: "₹7,990", discount: "4% off", rating: "4.8", reviews: "124", tag: "Yamaha",
    image: "https://yamahamusicstore.in/products-images/enlarge-image/VCV2260.jpg?v=1756718016", external: true },
  { id: 12, name: "Yamaha FS80C Guitar", category: "Guitars", price: "₹9,300", originalPrice: "₹9,490", discount: "2% off", rating: "4.7", reviews: "42", tag: "Yamaha",
    image: "https://yamahamusicstore.in/uploads/fs80c.webp", external: true },
  { id: 13, name: "Challenger Appolo 39 Guitar", category: "Guitars", price: "₹4,250", originalPrice: "₹4,500", discount: "6% off", rating: "4.6", reviews: "31", tag: "Challenger",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85" },
  { id: 14, name: "Kadence Frontier 40 Guitar", category: "Guitars", price: "₹5,000", originalPrice: "₹6,050", discount: "17% off", rating: "4.7", reviews: "67", tag: "Kadence",
    photo: "guitar2" },
  { id: 15, name: "Kadence Frontier FNTR EQ Guitar", category: "Guitars", price: "₹6,000", originalPrice: "₹6,600", discount: "9% off", rating: "4.7", reviews: "39", tag: "Kadence",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85" },
  { id: 16, name: "Kadence Acoustica 34 Guitar", category: "Guitars", price: "₹6,100", originalPrice: "₹6,600", discount: "8% off", rating: "4.7", reviews: "36", tag: "Kadence",
    image: "https://m.media-amazon.com/images/I/41i0Ey5seIL.jpg", external: true },
  { id: 17, name: "Kadence Acoustica A311 36 Guitar", category: "Guitars", price: "₹6,100", originalPrice: "₹6,600", discount: "8% off", rating: "4.7", reviews: "29", tag: "Kadence",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85" },
  { id: 18, name: "Kadence Classic Guitar 41 KC4INA", category: "Guitars", price: "₹7,999", originalPrice: "₹8,999", discount: "11% off", rating: "4.8", reviews: "43", tag: "Kadence",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85" },
  { id: 19, name: "Kadence Electric Guitar KST1", category: "Guitars", price: "₹13,000", originalPrice: "₹19,999", discount: "35% off", rating: "4.8", reviews: "52", tag: "Kadence",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", variants: ["Red", "Blue", "Black", "White"] },
  { id: 20, name: "Kadence Vivaldi 4/4 Violin", category: "Violins", price: "₹5,000", originalPrice: "₹6,050", discount: "17% off", rating: "4.7", reviews: "28", tag: "Kadence",
    photo: "violin" },
  { id: 21, name: "Cajon HB-01", category: "Percussion", price: "₹6,499", originalPrice: "₹6,999", discount: "7% off", rating: "4.7", reviews: "22", tag: "Cajon",
    photo: "drums" },
  { id: 22, name: "Cajon CL 50 A", category: "Percussion", price: "₹9,500", originalPrice: "₹10,499", discount: "10% off", rating: "4.8", reviews: "18", tag: "Cajon",
    photo: "drums" },
  { id: 23, name: "Cajon CL 2506", category: "Percussion", price: "₹5,000", originalPrice: "₹5,499", discount: "9% off", rating: "4.7", reviews: "19", tag: "Cajon",
    photo: "drums" },
  { id: 2, name: "Yamaha PSR-F52 Keyboard", category: "Keyboards", price: "₹9,200", originalPrice: "₹9,590", discount: "4% off", rating: "4.7", reviews: "89", tag: "Yamaha",
    image: "https://classic-educational.ae/cdn/shop/products/1jPmwa4ea9ezD_kk6-2ge1laOkXgJhnWf.jpg?v=1679898235", external: true },
  { id: 7, name: "Yamaha PSR-E283 Keyboard", category: "Keyboards", price: "₹12,600", originalPrice: "₹12,990", discount: "3% off", rating: "4.7", reviews: "42", tag: "Yamaha",
    image: "https://www.kley-zemer.co.il/Media/Uploads/PSR-E283_o_0004444444%281%29.webp", external: true },
  { id: 8, name: "Yamaha PSR-E383 Keyboard", category: "Keyboards", price: "₹17,600", originalPrice: "₹17,990", discount: "2% off", rating: "4.8", reviews: "31", tag: "Yamaha",
    image: "https://www.kley-zemer.co.il/Media/Uploads/PSR-E383_o_0001_8a8083281f8b4d739d1a388919a9e055111111%281%29.webp", external: true },
  { id: 9, name: "Yamaha PSR-i300 Keyboard", category: "Keyboards", price: "₹16,600", originalPrice: "₹16,990", discount: "2% off", rating: "4.7", reviews: "25", tag: "Yamaha",
    image: "https://joondalupmusic.com.au/cdn/shop/files/PSR-I300-o-0001_6e8f78754dfeadbafa6f5b36fd4b1ee6.jpg?v=1724216516", external: true },
  { id: 10, name: "Casio CTK-2550 Keyboard", category: "Keyboards", price: "₹9,700", originalPrice: "₹10,495", discount: "8% off", rating: "4.6", reviews: "54", tag: "Casio",
    image: "https://www.musicstores.in/img/p/2/0/9/7/2097.jpg", external: true },
  { id: 11, name: "Casio CT-S200 Keyboard", category: "Keyboards", price: "₹9,100", originalPrice: "₹9,495", discount: "4% off", rating: "4.7", reviews: "38", tag: "Casio",
    image: "https://acousticyard.com/cdn/shop/files/Casio-CTS200-Range-done.jpg?v=1717580993", external: true },
  { id: 3, name: "Kadence Ukulele 23", category: "String Instruments", price: "₹3,000", originalPrice: "₹3,300", discount: "9% off", rating: "4.6", reviews: "62", tag: "Kadence",
    image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Bamboo Flute – C Scale", category: "Wind Instruments", price: "₹1,250", originalPrice: "₹1,600", discount: "22% off", rating: "4.9", reviews: "46", tag: "Academy favourite",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Tabla Set", category: "Percussion", price: "₹6,500", originalPrice: "₹7,000", discount: "8% off", rating: "4.8", reviews: "37", tag: "Limited stock",
    photo: "drums" },
  { id: 6, name: "Beginner Music Essentials Kit", category: "Accessories", price: "₹1,899", originalPrice: "₹2,499", discount: "24% off", rating: "4.7", reviews: "73", tag: "Value combo",
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=85" },
];
