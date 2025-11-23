import { Product, Order } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Floral Summer Dress",
    price: 79.99,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXyt5ZZSKJn2dvAvcxvhqKi32fbbuBoK-vZZgYlW6oBUcJksP3bxSAuMpTKZxwCuo9I4venZstxIC2LWsl6265i4OeJoBYh-c7Hz3rzkEn6eVfEFYSOiDeun3Smy_m15upYz1fWyQ9EAIYfUC_-ip_LRDKx-gUXLiKKbWawfaxGqrfpzRlfnZ0bcWTvqLzAGiSv8XkUCpC-oMcH8_A-rWE3AmXU2gEmGyLVDbvutiCpxB9UJ9ARCIiwA2lj-KkbHtldmYo0ndf6-Y",
    category: "Dresses",
    isNew: true
  },
  {
    id: 2,
    name: "Classic Crewneck Tee",
    price: 24.99,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPsDLTU6pTKJZ4Rt3sYgZ-vunk8sWBa8bZw6zcs_BfAIMLL9g2aFvycR6RW5EQ5WDKvQEhjhxP5bysELk4UOA7QEl3Ep1amCDjhEFttregqCsezETsPrP0fA7MUsigAf9rzrOylPKvw5KGQ9Tm_0YkFLpEYVDdflQ6ZpGXp0c0Lcio52hPSWakENmmWrRGs9f_Pp2k8DGagvQvYvXJcqJCtMOKQ_A_dp5DFmHEn7rlUQB-R4gTDpNCiHQ7gGDo6-ZAHd4AwggWnCY",
    category: "Tops"
  },
  {
    id: 3,
    name: "Sleek Leather Heels",
    price: 120.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqOErWNqdMfSi8T8sWFN89HFilV_mXBw0o9Q_Ol5iW-LUSAxBV9r8fZ-9ANpVmJsscoztTcZv2NkcX35uysKJ9B2OBpIA1hqLjkkDLrrTbNAbIX1_dagLkzW9RljofjNjmh3Xc8FjOOYyXic6KYB-z_691JX0530-XC-hFvyWN4CMdERzlfngEQr7QmYBWd4mr9OvRxXyymy8blImdQMaOb2bigA89f74ys6KZ3IdmKXEZrNIvvQdfzqNoEbooNL_SFVWeccYuie0",
    category: "Shoes",
    isBestSeller: true
  },
  {
    id: 4,
    name: "Minimalist Crossbody Bag",
    price: 89.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCI6ejJTPHyf9OW5SIxsOSkhMVUhRunn5vjV462hSdusIsBOLbILOVMpi1x6e1W3BE9cADDzn0TZ1E4QAkRcbXiuiINpf0Ttyf09QKSU3tDmOXO5Z-CO-B__s3hRfZrIuRZEDcZ4G3fI1cbI8LP7u4FLE7rZn2MedL4RrhFTrZddNBTPFLNT8dHlOYUgYW9zhIkP9BGQgHpY1C6ZYf8qbUJKB0yvdyAFG9lCCa-IHHPpsd_18wwEuVOWw9U5nbGle5ZXvj-KW9KrTY",
    category: "Accessories"
  },
  {
    id: 5,
    name: "Minimalist Tee",
    price: 45.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDS8qTdzlfc2gKLwZ2YP59Te0oqEGQUvutERQXgSAAZoruUQak0tLBYS62T5zM08QiR-_G50inbgqPpYBDItNIabMJ0rwwFR4Z99CtVQYA_A6jo1c1M-oTFCXbAICJvQ0H1P_NyKk6RmtwJI5Z4ZtMt4ITsDwQn03Opbqr7UnypT6jXe-IfLmRBZBzIcr_YrBa_er5WTJHOsqNdydM2-pJxI6QCVWdZPNj6cKJNnRqtITxSAa_UH-cKAiedH2f5w6MRXePrHDYvB0E",
    category: "Tops"
  },
  {
    id: 6,
    name: "Retro Sneakers",
    price: 120.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlz177c7cccE-Oi7uZnV1J3vyYvBfGCe8z4yykOZvPrbY6JzPnwQ2CtWplynWvKTpUwBTMAVjy9YJ6Y98aBVJ4olXJ0eo7_cazg5U9UktDD_cZoMy_ceeynB2ctqh4wXfJLmXx5mK4CkGZAzVqgz28FMCjzQ_GW0C933F8lbP620u86eKe3jqj3ODqhM_KYIVVccFq30QBgZH76x3yRImqnHrjh6nS8PEwDyyhquwi-3EtxOYAc6jsu9PU_wyFoRa8hIds9HTGWH8",
    category: "Shoes"
  },
  {
    id: 7,
    name: "Wayfarer Sunglasses",
    price: 75.00,
    originalPrice: 90.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPCS2fH7Dbaliq2aV15Qf-eWwLD1zQ0If72XgQNvT5dJ00V3D84ReLB_6D4crRp5l_7bd5B16oRDLhRtSNORmg1uTw3lWNuDXzxVGgAwZRD6AUCYBoFmGz4lnJeatk629Ic_cvbsMdzkt4pAOPz55HAFrlpldlk1AGh1fPeuklQ8bwbm6-a9U1tybIG07McJF5HXAuXzxj9bwr-LyC0FQBBn7jT3tNrpoZ8gxffbp6IvgSigr_u1hE1nreCp3vF4FUycoMMdm-bG0",
    category: "Accessories",
    isOnSale: true
  },
  {
    id: 8,
    name: "Leather Kicks",
    price: 150.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-wLKg_SNizoePTNIlS7AdrNcgw4Krz88XEz6GYnvh8djAhLTzlMNdS1Ypwt4P3M8ThwNukXzgoWkxqJUdllge2eWpl0DMn9evl6zB0fMs-0ReOtuMePbePe2t0tGblSfrGovOisBn0YI4V2z-nr1iPUab2etjxC1hQETwJv7e8Jmt_tB439fCK2tRR2eB9l-sJq_Dv3r8IJB46l_hJIiBN-e07SJd8hkTDagSd18hckcXiVgnXl2fT82lXtCXFcEC7I6UvtvpJq8",
    category: "Shoes"
  },
  {
    id: 9,
    name: "Chronograph Watch",
    price: 250.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpUdj6P2wjTsbZhswZtzWRZQI396C-ibkRR5TqOZbnMo3fSynBNbtgJdafCfJ6qLAIW_I6JAiIPkYjGwQV2k97RDFRbgwXkorkTtHQgrbIvt4M49GNlxsaficu5_tYO9OPFDpCGgasM2cSKL40ZYfN9um0hmcWitUQ1bqk4M_pvLgkyQHUnCqwq6dWpsv432oq6_LAOiIgI5AzdSd-fLO8mwhEhmr8fj8oYPqOPYwPU0RmXQeHZsjGFTMIrjA1cJULWYPhg-GFL0g",
    category: "Accessories"
  },
  {
    id: 10,
    name: "Derby Shoes",
    price: 180.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ4AcN7IcuNIonPnVW2OyH1DGqWyQ0nv0RFsSVH5FWkuJof3HtbOJ18McW-SMKL3J3_S-P5Jpo2SQwMfO6WIstLn47vTnqG1gLr-lsi5zL8cd2HLexoNqrsQbOH6bLldjbwoztLxe1LOhw0y1DV-v5Pcw6vGKo0iYjBNnVkZnsD24CkdoArgExEqNhumoF5shS8LcloKfEaoB_zIDr0HW9Y526iwa80QOiLef1HrviueE1HhD5xNNau4QnYmpf8IEjJ5QtxYDmiX4",
    category: "Shoes"
  },
  {
    id: 11,
    name: "Elegant Modern Vase",
    price: 75.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhUWeUbBfvz6nRxc4NayjMYq4bkoTRoAuFwYPbe5vPoIXNp-lE-cM6hXWJnRkaOzwfyDOSxyFKZkTc4OHqLQUy3JMRG7wIeAipFXk0TUL9Ti1qPat2PMK_CX9k85WlkqXFQ4OQE3YbypNYD1hXv2gZSGFuBPCUTknvqJ9I8BOjFI6UCsOSv_TX7pp-vYXYHHXEbvhavutRcpcpvJy14cuxfk9SU50hX-YqcTeKM-ZFoX7UmHes5pC-05UbR7AxsN5fg8cXezFQUvM",
    category: "Homeware",
    rating: 4,
    reviews: 121
  }
];

export const ORDERS: Order[] = [
  { id: "#C123-8765", date: "Oct 15, 2023", total: 124.50, status: "Delivered" },
  { id: "#C123-8642", date: "Sep 28, 2023", total: 88.00, status: "Shipped" },
  { id: "#C123-8513", date: "Sep 25, 2023", total: 215.75, status: "Processing" },
];