export interface MenuVariant {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  variants?: MenuVariant[];
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Jollof Rice",
    description:
      "A delicious serving of perfectly cooked rice, infused with rich tomato sauce, authentic Nigerian spices, and a smoky party-style flavour.",
    price: "₦2500",
    image: "/images/jollofrice.jpg",
    category: "Main Course",
  },
  {
    id: 2,
    name: "White Rice",
    description:
      "Fluffy, perfectly steamed white rice served with rich, flavourful stew, sweet fried plantain, and your choice of meat.",
    price: "₦2000",
    image: "/images/basmati-rice.jpg",
    category: "Main Course",
  },
  {
    id: 3,
    name: "Beans",
    description:
      "Soft, tender beans cooked to perfection with a delicious blend of spices. Enjoy with fried plantain, bread, or garri.",
    price: "₦400 per spoon",
    image: "/images/beans.jpg",
    category: "Sides",
  },
  {
    id: 4,
    name: "Yam Porridge",
    description:
      "Chunks of soft yam simmered in a rich, savoury palm oil sauce with fresh peppers, seasoning, and aromatic spices.",
    price: "₦2000 per plate",
    image: "/images/porridge.jpeg",
    category: "Main Course",
  },
  {
    id: 5,
    name: "Fufu",
    description:
      "Smooth, soft, and satisfying fufu, freshly prepared and perfect for enjoying with your favourite Nigerian soup.",
    price: "₦300 per wrap",
    image: "/images/fufu.jpeg",
    category: "Sides",
  },
  {
    id: 6,
    name: "Semo",
    description:
      "Freshly prepared, smooth, and stretchy semo, the perfect companion for a hearty bowl of traditional Nigerian soup.",
    price: "₦400 per wrap",
    image: "/images/semo.jpeg",
    category: "Sides",
  },
  {
    id: 7,
    name: "Noodles",
    description:
      "Hot, tasty, and perfectly seasoned Indomie noodles served with a freshly prepared egg.",
    price: "From ₦1,000",
    image: "/images/noodlesndegg.jpeg",
    category: "Main Course",
    variants: [
      { id: "small", label: "Small", price: 1000 },
      { id: "medium", label: "Medium", price: 1700 },
      { id: "large", label: "Large", price: 2200 },
    ],
  },
  {
    id: 9,
    name: "Plantain",
    description:
      "Golden, sweet, and crispy fried plantain with a soft, delicious centre. The perfect treat to complement any meal.",
    price: "₦50 per one",
    image: "/images/friedplaintain.jpg",
    category: "Sides",
  },
  {
    id: 10,
    name: "Meat",
    description:
      "Tender, flavourful meat seasoned with authentic Nigerian spices and cooked just right for a satisfying bite.",
    price: "₦400",
    image: "/images/meat.jpg",
    category: "Proteins",
  },
  {
    id: 11,
    name: "Fried Yam",
    description:
      "Crispy golden yam slices, fried to perfection with a soft, fluffy centre. Served with delicious egg sauce for a satisfying treat.",
    price: "₦1500 per serving",
    image: "/images/friedyamegg.jpeg",
    category: "Sides",
  },
  {
    id: 12,
    name: "Cooked Yam",
    description:
      "Fresh yam boiled to soft, tender perfection and served warm. A simple, satisfying Nigerian favourite, perfect with rich egg sauce or palm oil.",
    price: "₦2000 per serving",
    image: "/images/cookedyamegg.jpeg",
    category: "Sides",
  },
  {
    id: 13,
    name: "Fried Potatoes",
    description:
      "Fresh potato slices fried until golden and crispy, served with tasty, freshly prepared egg sauce for a delightful meal.",
    price: "₦1500 per serving",
    image: "/images/friedpotatoesegg.jpeg",
    category: "Sides",
  },
  {
    id: 14,
    name: "Buns",
    description:
      "Freshly prepared Nigerian buns with a golden, slightly crunchy outside and a soft, sweet, fluffy centre. Perfect for a tasty snack.",
    price: "₦100 per one",
    image: "/images/buns.webp",
    category: "Snacks",
  },
  {
    id: 15,
    name: "Puff Puff",
    description:
      "Soft, fluffy, and deliciously sweet Nigerian puff puff, freshly fried until golden brown. A perfect snack for any time of the day.",
    price: "₦100 per one",
    image: "/images/puffpuff.jpeg",
    category: "Snacks",
  },
  {
    id: 16,
    name: "Egg Roll",
    description:
      "A delicious boiled egg wrapped in soft, lightly sweetened dough and fried until golden brown. A satisfying Nigerian snack.",
    price: "₦500 per one",
    image: "/images/eggroll.jpeg",
    category: "Snacks",
  },
  {
    id: 17,
    name: "Doughnut",
    description:
      "Soft, fluffy, and deliciously sweet doughnuts, freshly prepared and fried until golden brown. A delightful treat for any time of the day.",
    price: "₦500 per one",
    image: "/images/doughnut.jpeg",
    category: "Snacks",
  },
  {
    id: 18,
    name: "Bread",
    description:
      "Fresh, soft, and delicious bread, perfect for breakfast or enjoying with your favourite meals.",
    price: "From ₦400",
    image: "/images/bread.jpeg",
    category: "Snacks",
    variants: [
      { id: "small", label: "Small", price: 400 },
      { id: "medium", label: "Medium", price: 500 },
      { id: "large", label: "Large", price: 800 },
      { id: "extra-large", label: "Extra Large", price: 1000 },
    ],
  },
];
