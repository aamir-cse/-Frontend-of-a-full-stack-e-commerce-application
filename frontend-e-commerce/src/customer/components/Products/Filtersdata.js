// export const colorOptions = [
//   "white",
//   "Black",
//   "Red",
//   "maroon",
//   "Beige",
//   "pink",
//   "Green",
//   "yellow",
// ];

export const filters = [
  {
    id: "color",
    name: "Color",
    options: [
      { value: "white", label: "White" },
      { value: "beige", label: "Beige" },
      { value: "blue", label: "Blue" },
      { value: "brown", label: "Brown" },
      { value: "green", label: "Green" },
      { value: "purple", label: "Purple" },
    ],
  },
  {
    id: "size",
    name: "Size",
    options: [
      { value: "S", label: "XS" },
      { value: "M", label: "S" },
      { value: "L", label: "M" },
      { value: "XL", label: "L" },
      { value: "2XL", label: "XL" },
    ],
  },
];

export const singleFilters = [
  {
    id: "price",
    name: "Price",
    options: [
      { value: "0-50", label: "$0 - $50" },
      { value: "50-100", label: "$50 - $100" },
      { value: "100-200", label: "$100 - $200" },
      { value: "200+", label: "$200+" },
    ],
  },
  {
    id: "discount",
    name: "Discount Range",
    options: [
      { value: "10%", label: "10% above" },
      { value: "20%", label: "20% above" },
      { value: "30%", label: "30% above" },
      { value: "40%", label: "40% above" },
      { value: "50%", label: "50% above" },
    ],
  },
  {
    id: "stock",
    name: "Stock Availability",
    options: [
      { value: "in-stock", label: "In Stock" },
      { value: "out-of-stock", label: "Out of Stock" },
    ],
  },
];

 