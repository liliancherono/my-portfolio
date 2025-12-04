const products = [
  {
    id: 1,
    name: "Radiance Renewal Serum",
    price: 89,
    oldPrice: 99,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.8,
    tags: ["All Skin Types", "Brightening", "Anti-aging"],
    badges: ["Bestseller"],
    ingredients: ["Hyaluronic Acid", "Vitamin C", "Niacinamide"],
    description: "Advanced serum that renews skin radiance and reduces fine lines.",
    reviews: [
      { user: "Sarah", rating: 5, comment: "Transformed my skin! So radiant now." },
      { user: "Emma", rating: 5, comment: "Worth every penny, amazing results." }
    ]
  },
  {
    id: 2,
    name: "Cloud Nine Moisturizer",
    price: 68,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.9,
    tags: ["Dry Skin", "Sensitive", "Hydrating"],
    badges: ["New"],
    ingredients: ["Shea Butter", "Hyaluronic Acid", "Aloe Vera"],
    description: "Ultra-hydrating moisturizer that leaves skin feeling like clouds.",
    reviews: [
      { user: "Lily", rating: 5, comment: "My dry skin is finally happy!" }
    ]
  },
  {
    id: 3,
    name: "Luminous Glow Mask",
    price: 58,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.7,
    tags: ["All Skin Types", "Brightening", "Weekly Treatment"],
    badges: ["Sale"],
    ingredients: ["Vitamin C", "Turmeric", "Honey"],
    description: "Weekly mask that illuminates and brightens dull skin.",
    reviews: [
      { user: "Anna", rating: 5, comment: "My skin glows after every use!" }
    ]
  },
  {
    id: 4,
    name: "Velvet Rose Night Cream",
    price: 72,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.9,
    tags: ["Dry Skin", "Mature Skin", "Repairing"],
    badges: ["Bestseller"],
    ingredients: ["Rosehip Oil", "Retinol", "Peptides"],
    description: "Luxurious night cream that repairs and rejuvenates overnight.",
    reviews: [
      { user: "Mia", rating: 5, comment: "Wake up to velvet-soft skin!" }
    ]
  },
  {
    id: 5,
    name: "Zen Garden Face Oil",
    price: 54,
    image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.6,
    tags: ["Dry Skin", "Oily Skin", "Balancing"],
    badges: [],
    ingredients: ["Jojoba Oil", "Lavender Oil", "Chamomile"],
    description: "Calming face oil that balances and nourishes all skin types.",
    reviews: [
      { user: "Zoe", rating: 4, comment: "So calming and effective." }
    ]
  },
  {
    id: 6,
    name: "HydraPure Toner",
    price: 45,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.5,
    tags: ["All Skin Types", "Hydrating", "Balancing"],
    badges: ["New"],
    ingredients: ["Witch Hazel", "Hyaluronic Acid", "Green Tea"],
    description: "Gentle toner that hydrates and balances skin pH.",
    reviews: [
      { user: "Bella", rating: 5, comment: "Refreshes without drying!" }
    ]
  },
  {
    id: 7,
    name: "Daily Bright Cleanser",
    price: 39,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.7,
    tags: ["All Skin Types", "Brightening", "Gentle"],
    badges: [],
    ingredients: ["Vitamin C", "Gentle Surfactants", "Aloe Vera"],
    description: "Daily cleanser that brightens while being ultra-gentle.",
    reviews: [
      { user: "Sophie", rating: 4, comment: "Clean and bright skin every day!" }
    ]
  },
  {
    id: 8,
    name: "Lip Therapy Balm",
    price: 28,
    image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Lips",
    rating: 4.8,
    tags: ["Dry Lips", "Chapped", "Healing"],
    badges: ["Bestseller"],
    ingredients: ["Beeswax", "Shea Butter", "Vitamin E"],
    description: "Healing balm that restores and protects dry, chapped lips.",
    reviews: [
      { user: "Lily", rating: 5, comment: "My lips are finally soft again!" }
    ]
  },
  {
    id: 9,
    name: "GlowBoost Vitamin C Drops",
    price: 76,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.9,
    tags: ["All Skin Types", "Brightening", "Anti-aging"],
    badges: ["Sale"],
    ingredients: ["Vitamin C", "Ferulic Acid", "Hyaluronic Acid"],
    description: "Powerful vitamin C serum that boosts glow and fights aging.",
    reviews: [
      { user: "Emma", rating: 5, comment: "My skin is glowing like never before!" }
    ]
  },
  {
    id: 10,
    name: "Pure Balance Clay Mask",
    price: 52,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Skincare",
    rating: 4.6,
    tags: ["Oily Skin", "Acne", "Detoxifying"],
    badges: [],
    ingredients: ["Kaolin Clay", "Tea Tree Oil", "Charcoal"],
    description: "Deep cleansing clay mask that purifies and balances oily skin.",
    reviews: [
      { user: "Olivia", rating: 4, comment: "Clears my pores perfectly!" }
    ]
  },
  {
    id: 11,
    name: "SoftTouch Makeup Brushes",
    price: 29,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Tools",
    rating: 4.7,
    tags: ["Professional", "Soft", "Durable"],
    badges: ["New"],
    ingredients: [],
    description: "Ultra-soft makeup brushes for professional application.",
    reviews: [
      { user: "Isabella", rating: 5, comment: "So soft and applies makeup perfectly!" }
    ]
  },
  {
    id: 12,
    name: "Rose Quartz Facial Roller",
    price: 32,
    image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    category: "Tools",
    rating: 4.8,
    tags: ["Cooling", "Massage", "Crystal"],
    badges: [],
    ingredients: [],
    description: "Cooling rose quartz roller for facial massage and lymphatic drainage.",
    reviews: [
      { user: "Charlotte", rating: 5, comment: "My skin feels amazing after using this!" }
    ]
  }
];

module.exports = products;