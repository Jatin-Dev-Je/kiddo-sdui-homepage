import { Product } from "../contracts";

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

export const products: Product[] = [
  { id: "diaper-eco", name: "Eco Diapers", price: 449, imageUrl: image("photo-1584473457409-ce82e1a9712b"), action: { type: "ADD_TO_CART", payload: { id: "diaper-eco", name: "Eco Diapers", price: 449 } } },
  { id: "wipes-aloe", name: "Aloe Wipes", price: 149, imageUrl: image("photo-1583947215259-38e31be8751f"), action: { type: "ADD_TO_CART", payload: { id: "wipes-aloe", name: "Aloe Wipes", price: 149 } } },
  { id: "plush-bunny", name: "Plush Bunny", price: 399, imageUrl: image("photo-1596461404969-9ae70f2830c1"), action: { type: "ADD_TO_CART", payload: { id: "plush-bunny", name: "Plush Bunny", price: 399 } } },
  { id: "baby-lotion", name: "Baby Lotion", price: 239, imageUrl: image("photo-1608571423902-eed4a5ad8108"), action: { type: "ADD_TO_CART", payload: { id: "baby-lotion", name: "Baby Lotion", price: 239 } } },
  { id: "sippy-cup", name: "Sippy Cup", price: 199, imageUrl: image("photo-1528750717929-32abb73d3bd9"), action: { type: "ADD_TO_CART", payload: { id: "sippy-cup", name: "Sippy Cup", price: 199 } } },
  { id: "story-book", name: "Bedtime Book", price: 299, imageUrl: image("photo-1512820790803-83ca734da794"), action: { type: "ADD_TO_CART", payload: { id: "story-book", name: "Bedtime Book", price: 299 } } },
  { id: "wood-blocks", name: "Wood Blocks", price: 549, imageUrl: image("photo-1596464716127-f2a82984de30"), action: { type: "ADD_TO_CART", payload: { id: "wood-blocks", name: "Wood Blocks", price: 549 } } },
  { id: "bath-duck", name: "Bath Duck", price: 129, imageUrl: image("photo-1587654780291-39c9404d746b"), action: { type: "ADD_TO_CART", payload: { id: "bath-duck", name: "Bath Duck", price: 129 } } },
  { id: "soft-blanket", name: "Soft Blanket", price: 699, imageUrl: image("photo-1515488042361-ee00e0ddd4e4"), action: { type: "ADD_TO_CART", payload: { id: "soft-blanket", name: "Soft Blanket", price: 699 } } },
  { id: "teether-ring", name: "Teether Ring", price: 159, imageUrl: image("photo-1604881991720-f91add269bed"), action: { type: "ADD_TO_CART", payload: { id: "teether-ring", name: "Teether Ring", price: 159 } } },
  { id: "feeding-bowl", name: "Feeding Bowl", price: 249, imageUrl: image("photo-1555252333-9f8e92e65df9"), action: { type: "ADD_TO_CART", payload: { id: "feeding-bowl", name: "Feeding Bowl", price: 249 } } },
  { id: "sleep-suit", name: "Sleep Suit", price: 499, imageUrl: image("photo-1522771930-78848d9293e8"), action: { type: "ADD_TO_CART", payload: { id: "sleep-suit", name: "Sleep Suit", price: 499 } } },
  { id: "lunch-box", name: "Lunch Box", price: 349, imageUrl: image("photo-1533089860892-a7c6f0a88666"), action: { type: "ADD_TO_CART", payload: { id: "lunch-box", name: "Lunch Box", price: 349 } } },
  { id: "school-bag", name: "Tiny Backpack", price: 899, imageUrl: image("photo-1553062407-98eeb64c6a62"), action: { type: "ADD_TO_CART", payload: { id: "school-bag", name: "Tiny Backpack", price: 899 } } },
  { id: "water-bottle", name: "Water Bottle", price: 269, imageUrl: image("photo-1602143407151-7111542de6e8"), action: { type: "ADD_TO_CART", payload: { id: "water-bottle", name: "Water Bottle", price: 269 } } },
  { id: "crayon-set", name: "Crayon Set", price: 179, imageUrl: image("photo-1513364776144-60967b0f800f"), action: { type: "ADD_TO_CART", payload: { id: "crayon-set", name: "Crayon Set", price: 179 } } },
  { id: "zoo-ticket", name: "Petting Zoo Ticket", price: 299, imageUrl: image("photo-1501706362039-c6e8091f2eaa"), action: { type: "BOOK_EVENT", payload: { eventId: "petting-zoo-summer" } } },
  { id: "pool-float", name: "Mini Pool Float", price: 599, imageUrl: image("photo-1507525428034-b723cf961d3e"), action: { type: "ADD_TO_CART", payload: { id: "pool-float", name: "Mini Pool Float", price: 599 } } },
  { id: "sun-hat", name: "Sun Hat", price: 299, imageUrl: image("photo-1521369909029-2afed882baee"), action: { type: "ADD_TO_CART", payload: { id: "sun-hat", name: "Sun Hat", price: 299 } } },
  { id: "mystery-gift", name: "Mystery Gift", price: 0, imageUrl: image("photo-1513201099705-a9746e1e201f"), action: { type: "APPLY_MYSTERY_GIFT_COUPON", payload: { couponId: "kiddo-mystery-2026" } } },
];
