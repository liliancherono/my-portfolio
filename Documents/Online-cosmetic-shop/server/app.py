from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Sample product data
products = [
    {
        "id": 1,
        "name": "Radiance Renewal Serum",
        "price": 89,
        "oldPrice": 99,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["All Skin Types", "Brightening", "Anti-aging"],
        "badges": ["Bestseller"],
        "ingredients": ["Hyaluronic Acid", "Vitamin C", "Niacinamide"],
        "description": "Advanced serum that renews skin radiance and reduces fine lines.",
        "reviews": [
            {"user": "Sarah", "rating": 5, "comment": "Transformed my skin! So radiant now."},
            {"user": "Emma", "rating": 5, "comment": "Worth every penny, amazing results."}
        ]
    },
    {
        "id": 2,
        "name": "Cloud Nine Moisturizer",
        "price": 68,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Dry Skin", "Sensitive", "Hydrating"],
        "badges": ["New"],
        "ingredients": ["Shea Butter", "Hyaluronic Acid", "Aloe Vera"],
        "description": "Ultra-hydrating moisturizer that leaves skin feeling like clouds.",
        "reviews": [
            {"user": "Lily", "rating": 5, "comment": "My dry skin is finally happy!"}
        ]
    },
    {
        "id": 3,
        "name": "Luminous Glow Mask",
        "price": 58,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["All Skin Types", "Brightening", "Weekly Treatment"],
        "badges": ["Sale"],
        "ingredients": ["Vitamin C", "Turmeric", "Honey"],
        "description": "Weekly mask that illuminates and brightens dull skin.",
        "reviews": [
            {"user": "Anna", "rating": 5, "comment": "My skin glows after every use!"}
        ]
    },
    {
        "id": 4,
        "name": "Velvet Rose Night Cream",
        "price": 72,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Dry Skin", "Mature Skin", "Repairing"],
        "badges": ["Bestseller"],
        "ingredients": ["Rosehip Oil", "Retinol", "Peptides"],
        "description": "Luxurious night cream that repairs and rejuvenates overnight.",
        "reviews": [
            {"user": "Mia", "rating": 5, "comment": "Wake up to velvet-soft skin!"}
        ]
    },
    {
        "id": 5,
        "name": "Zen Garden Face Oil",
        "price": 54,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.6,
        "tags": ["Dry Skin", "Oily Skin", "Balancing"],
        "badges": [],
        "ingredients": ["Jojoba Oil", "Lavender Oil", "Chamomile"],
        "description": "Calming face oil that balances and nourishes all skin types.",
        "reviews": [
            {"user": "Zoe", "rating": 4, "comment": "So calming and effective."}
        ]
    },
    {
        "id": 6,
        "name": "HydraPure Toner",
        "price": 45,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.5,
        "tags": ["All Skin Types", "Hydrating", "Balancing"],
        "badges": ["New"],
        "ingredients": ["Witch Hazel", "Hyaluronic Acid", "Green Tea"],
        "description": "Gentle toner that hydrates and balances skin pH.",
        "reviews": [
            {"user": "Bella", "rating": 5, "comment": "Refreshes without drying!"}
        ]
    },
    {
        "id": 7,
        "name": "Daily Bright Cleanser",
        "price": 39,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["All Skin Types", "Brightening", "Gentle"],
        "badges": [],
        "ingredients": ["Vitamin C", "Gentle Surfactants", "Aloe Vera"],
        "description": "Daily cleanser that brightens while being ultra-gentle.",
        "reviews": [
            {"user": "Sophie", "rating": 4, "comment": "Clean and bright skin every day!"}
        ]
    },
    {
        "id": 8,
        "name": "Lip Therapy Balm",
        "price": 28,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Lips",
        "rating": 4.8,
        "tags": ["Dry Lips", "Chapped", "Healing"],
        "badges": ["Bestseller"],
        "ingredients": ["Beeswax", "Shea Butter", "Vitamin E"],
        "description": "Healing balm that restores and protects dry, chapped lips.",
        "reviews": [
            {"user": "Lily", "rating": 5, "comment": "My lips are finally soft again!"}
        ]
    },
    {
        "id": 9,
        "name": "GlowBoost Vitamin C Drops",
        "price": 76,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["All Skin Types", "Brightening", "Anti-aging"],
        "badges": ["Sale"],
        "ingredients": ["Vitamin C", "Ferulic Acid", "Hyaluronic Acid"],
        "description": "Powerful vitamin C serum that boosts glow and fights aging.",
        "reviews": [
            {"user": "Emma", "rating": 5, "comment": "My skin is glowing like never before!"}
        ]
    },
    {
        "id": 10,
        "name": "Pure Balance Clay Mask",
        "price": 52,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.6,
        "tags": ["Oily Skin", "Acne", "Detoxifying"],
        "badges": [],
        "ingredients": ["Kaolin Clay", "Tea Tree Oil", "Charcoal"],
        "description": "Deep cleansing clay mask that purifies and balances oily skin.",
        "reviews": [
            {"user": "Olivia", "rating": 4, "comment": "Clears my pores perfectly!"}
        ]
    },
    {
        "id": 11,
        "name": "SoftTouch Makeup Brushes",
        "price": 29,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Tools",
        "rating": 4.7,
        "tags": ["Professional", "Soft", "Durable"],
        "badges": ["New"],
        "ingredients": [],
        "description": "Ultra-soft makeup brushes for professional application.",
        "reviews": [
            {"user": "Isabella", "rating": 5, "comment": "So soft and applies makeup perfectly!"}
        ]
    },
    {
        "id": 12,
        "name": "Rose Quartz Facial Roller",
        "price": 32,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Tools",
        "rating": 4.8,
        "tags": ["Cooling", "Massage", "Crystal"],
        "badges": [],
        "ingredients": [],
        "description": "Cooling rose quartz roller for facial massage and lymphatic drainage.",
        "reviews": [
            {"user": "Charlotte", "rating": 5, "comment": "My skin feels amazing after using this!"}
        ]
    },
    {
        "id": 13,
        "name": "Vitamin C Brightening Serum",
        "price": 85,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Brightening", "Anti-aging", "Vitamin C"],
        "badges": ["Bestseller"],
        "ingredients": ["Vitamin C", "Hyaluronic Acid", "Ferulic Acid"],
        "description": "Powerful vitamin C serum that brightens and evens skin tone.",
        "reviews": [
            {"user": "Sophia", "rating": 5, "comment": "My skin looks so much brighter!"}
        ]
    },
    {
        "id": 14,
        "name": "Hyaluronic Acid Hydrating Mask",
        "price": 48,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["Hydrating", "Sheet Mask", "Overnight"],
        "badges": ["New"],
        "ingredients": ["Hyaluronic Acid", "Aloe Vera", "Chamomile"],
        "description": "Intensely hydrating sheet mask for overnight treatment.",
        "reviews": [
            {"user": "Isabella", "rating": 5, "comment": "My skin wakes up so hydrated!"}
        ]
    },
    {
        "id": 15,
        "name": "Retinol Anti-Aging Cream",
        "price": 92,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["Anti-aging", "Retinol", "Night Cream"],
        "badges": ["Bestseller"],
        "ingredients": ["Retinol", "Peptides", "Hyaluronic Acid"],
        "description": "Advanced retinol cream that reduces fine lines and wrinkles.",
        "reviews": [
            {"user": "Olivia", "rating": 5, "comment": "Noticeable improvement in my fine lines!"}
        ]
    },
    {
        "id": 16,
        "name": "Niacinamide Pore Minimizer",
        "price": 65,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.6,
        "tags": ["Pore-minimizing", "Oil Control", "Brightening"],
        "badges": [],
        "ingredients": ["Niacinamide", "Zinc", "Centella Asiatica"],
        "description": "Controls oil and minimizes pores for smoother skin.",
        "reviews": [
            {"user": "Ava", "rating": 4, "comment": "My pores look much smaller!"}
        ]
    },
    {
        "id": 17,
        "name": "Collagen Boosting Eye Cream",
        "price": 78,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Eye Care", "Anti-aging", "Hydrating"],
        "badges": ["Sale"],
        "ingredients": ["Peptides", "Caffeine", "Hyaluronic Acid"],
        "description": "Reduces dark circles and fine lines around the eyes.",
        "reviews": [
            {"user": "Mia", "rating": 5, "comment": "My under-eye area looks so much better!"}
        ]
    },
    {
        "id": 18,
        "name": "Green Tea Soothing Toner",
        "price": 42,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.5,
        "tags": ["Soothing", "Antioxidant", "Alcohol-free"],
        "badges": [],
        "ingredients": ["Green Tea", "Aloe Vera", "Panthenol"],
        "description": "Calming toner that soothes and balances skin.",
        "reviews": [
            {"user": "Harper", "rating": 4, "comment": "So gentle and refreshing!"}
        ]
    },
    {
        "id": 19,
        "name": "Charcoal Detoxifying Cleanser",
        "price": 38,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.4,
        "tags": ["Detoxifying", "Deep Clean", "Oil Control"],
        "badges": ["New"],
        "ingredients": ["Activated Charcoal", "Tea Tree Oil", "Salicylic Acid"],
        "description": "Deep cleansing charcoal face wash for clear skin.",
        "reviews": [
            {"user": "Evelyn", "rating": 4, "comment": "Draws out all the impurities!"}
        ]
    },
    {
        "id": 20,
        "name": "Peptide Firming Moisturizer",
        "price": 88,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["Firming", "Anti-aging", "Hydrating"],
        "badges": ["Bestseller"],
        "ingredients": ["Peptides", "Hyaluronic Acid", "Vitamin E"],
        "description": "Firming moisturizer that lifts and tightens skin.",
        "reviews": [
            {"user": "Abigail", "rating": 5, "comment": "My skin feels so firm and lifted!"}
        ]
    },
    {
        "id": 21,
        "name": "CBD Calming Face Oil",
        "price": 95,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["Calming", "CBD", "Natural"],
        "badges": ["New"],
        "ingredients": ["CBD Oil", "Jojoba Oil", "Lavender Oil"],
        "description": "Soothing CBD-infused face oil for stressed skin.",
        "reviews": [
            {"user": "Ella", "rating": 5, "comment": "Calms my sensitive skin perfectly!"}
        ]
    },
    {
        "id": 22,
        "name": "AHA/BHA Exfoliating Serum",
        "price": 72,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.6,
        "tags": ["Exfoliating", "Brightening", "Chemical"],
        "badges": [],
        "ingredients": ["Glycolic Acid", "Salicylic Acid", "Lactic Acid"],
        "description": "Gentle chemical exfoliant for smooth, bright skin.",
        "reviews": [
            {"user": "Scarlett", "rating": 4, "comment": "My skin texture is so much better!"}
        ]
    },
    {
        "id": 23,
        "name": "Probiotic Skin Reset Serum",
        "price": 89,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["Probiotic", "Barrier Repair", "Sensitive Skin"],
        "badges": ["Sale"],
        "ingredients": ["Probiotics", "Ceramides", "Prebiotics"],
        "description": "Restores skin barrier and microbiome balance.",
        "reviews": [
            {"user": "Victoria", "rating": 5, "comment": "My skin barrier feels so strong now!"}
        ]
    },
    {
        "id": 24,
        "name": "Snail Mucin Repair Cream",
        "price": 76,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Repairing", "Hydrating", "Snail Mucin"],
        "badges": ["Bestseller"],
        "ingredients": ["Snail Mucin", "Hyaluronic Acid", "Panthenol"],
        "description": "Healing snail mucin cream for damaged skin.",
        "reviews": [
            {"user": "Madison", "rating": 5, "comment": "Healed my dry, irritated skin!"}
        ]
    },
    {
        "id": 25,
        "name": "Bakuchiol Natural Retinol",
        "price": 82,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["Natural", "Anti-aging", "Gentle"],
        "badges": ["New"],
        "ingredients": ["Bakuchiol", "Hyaluronic Acid", "Vitamin E"],
        "description": "Gentle plant-based alternative to retinol.",
        "reviews": [
            {"user": "Luna", "rating": 5, "comment": "All the benefits of retinol without irritation!"}
        ]
    },
    {
        "id": 26,
        "name": "Blue Light Protection SPF",
        "price": 55,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.5,
        "tags": ["SPF", "Blue Light", "Daily Protection"],
        "badges": [],
        "ingredients": ["Zinc Oxide", "Antioxidants", "Hyaluronic Acid"],
        "description": "Protects against UV and blue light damage.",
        "reviews": [
            {"user": "Grace", "rating": 4, "comment": "Great protection for screen time!"}
        ]
    },
    {
        "id": 27,
        "name": "Matcha Green Tea Mask",
        "price": 52,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.6,
        "tags": ["Antioxidant", "Detoxifying", "Brightening"],
        "badges": ["Sale"],
        "ingredients": ["Matcha", "Green Tea", "Vitamin C"],
        "description": "Antioxidant-rich mask for glowing, detoxified skin.",
        "reviews": [
            {"user": "Chloe", "rating": 5, "comment": "My skin looks so fresh and bright!"}
        ]
    },
    {
        "id": 28,
        "name": "Centella Asiatica Soothing Gel",
        "price": 68,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["Soothing", "Centella", "Sensitive Skin"],
        "badges": ["Bestseller"],
        "ingredients": ["Centella Asiatica", "Panthenol", "Allantoin"],
        "description": "Calming gel for irritated and sensitive skin.",
        "reviews": [
            {"user": "Penelope", "rating": 5, "comment": "Soothes my eczema flare-ups!"}
        ]
    },
    {
        "id": 29,
        "name": "Hormone Balancing Serum",
        "price": 98,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["Hormonal", "Balancing", "Adult Acne"],
        "badges": ["New"],
        "ingredients": ["Niacinamide", "Zinc", "Salicylic Acid"],
        "description": "Targets hormonal breakouts and oiliness.",
        "reviews": [
            {"user": "Layla", "rating": 5, "comment": "Finally cleared my hormonal acne!"}
        ]
    },
    {
        "id": 30,
        "name": "Gold Peptide Luxury Cream",
        "price": 125,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Luxury", "Anti-aging", "Gold"],
        "badges": ["Premium"],
        "ingredients": ["24K Gold", "Peptides", "Hyaluronic Acid"],
        "description": "Luxurious gold-infused cream for ultimate skin luxury.",
        "reviews": [
            {"user": "Zoe", "rating": 5, "comment": "Feels like pure luxury on my skin!"}
        ]
    },
    {
        "id": 31,
        "name": "CeraVe Hydrating Facial Cleanser",
        "price": 12,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["Gentle", "Hydrating", "Dermatologist-tested"],
        "badges": ["Drugstore"],
        "ingredients": ["Ceramides", "Hyaluronic Acid", "Niacinamide"],
        "description": "Gentle, hydrating cleanser that restores the skin's barrier.",
        "reviews": [
            {"user": "Emma", "rating": 5, "comment": "My skin feels so clean and hydrated!"}
        ]
    },
    {
        "id": 32,
        "name": "The Ordinary Hyaluronic Acid 2% + B5",
        "price": 7,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["Hydrating", "Affordable", "Multi-molecular"],
        "badges": ["Bestseller"],
        "ingredients": ["Hyaluronic Acid", "Vitamin B5", "Water"],
        "description": "Multi-weight hyaluronic acid for all-day hydration.",
        "reviews": [
            {"user": "Sophia", "rating": 5, "comment": "Game-changer for dry skin!"}
        ]
    },
    {
        "id": 33,
        "name": "Drunk Elephant C-Firma Day Serum",
        "price": 78,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Brightening", "Vitamin C", "Clean"],
        "badges": ["Clean Beauty"],
        "ingredients": ["Vitamin C", "Vitamin E", "Ferulic Acid"],
        "description": "Brightening vitamin C serum with stable, gentle formula.",
        "reviews": [
            {"user": "Olivia", "rating": 5, "comment": "My skin tone is so much more even!"}
        ]
    },
    {
        "id": 34,
        "name": "La Mer The Concentrate",
        "price": 190,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["Luxury", "Healing", "Miracle Broth"],
        "badges": ["Luxury"],
        "ingredients": ["Miracle Broth", "Seaweed", "Vitamins"],
        "description": "Legendary healing concentrate for all skin concerns.",
        "reviews": [
            {"user": "Isabella", "rating": 5, "comment": "Worth every penny for the results!"}
        ]
    },
    {
        "id": 35,
        "name": "SK-II Facial Treatment Essence",
        "price": 150,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.9,
        "tags": ["Hydrating", "Pitera", "Japanese"],
        "badges": ["Cult Favorite"],
        "ingredients": ["Pitera", "Yeast Extract", "Amino Acids"],
        "description": "Iconic essence that delivers radiant, youthful skin.",
        "reviews": [
            {"user": "Mia", "rating": 5, "comment": "My skin is glowing like never before!"}
        ]
    },
    {
        "id": 36,
        "name": "Estee Lauder Advanced Night Repair",
        "price": 98,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.7,
        "tags": ["Anti-aging", "Repair", "Night Cream"],
        "badges": ["Bestseller"],
        "ingredients": ["Retinol", "Peptides", "Antioxidants"],
        "description": "Overnight repair serum that rejuvenates and renews.",
        "reviews": [
            {"user": "Charlotte", "rating": 5, "comment": "Wake up to fresher, younger-looking skin!"}
        ]
    },
    {
        "id": 37,
        "name": "Kiehl's Ultra Facial Cream",
        "price": 32,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.6,
        "tags": ["Hydrating", "Affordable", "Long-lasting"],
        "badges": ["Drugstore"],
        "ingredients": ["Squalane", "Shea Butter", "Vitamins"],
        "description": "Rich, hydrating cream that lasts all day.",
        "reviews": [
            {"user": "Amelia", "rating": 4, "comment": "Perfect for dry winter skin!"}
        ]
    },
    {
        "id": 38,
        "name": "Clinique Dramatically Different Moisturizing Gel",
        "price": 28,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.5,
        "tags": ["Oil-free", "Hydrating", "All Skin Types"],
        "badges": ["Allergy-tested"],
        "ingredients": ["Aloe", "Glycerin", "Butylene Glycol"],
        "description": "Oil-free gel that hydrates without greasiness.",
        "reviews": [
            {"user": "Harper", "rating": 4, "comment": "Great for oily skin that needs hydration!"}
        ]
    },
    {
        "id": 39,
        "name": "Paula's Choice Skin Perfecting 2% BHA Lotion",
        "price": 32,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.8,
        "tags": ["Exfoliating", "BHA", "Salicylic Acid"],
        "badges": ["Effective"],
        "ingredients": ["Salicylic Acid", "Allantoin", "Panthenol"],
        "description": "Gentle exfoliating lotion that clears pores.",
        "reviews": [
            {"user": "Evelyn", "rating": 5, "comment": "Cleared my acne and smoothed my skin!"}
        ]
    },
    {
        "id": 40,
        "name": "Neutrogena Hydro Boost Water Gel",
        "price": 18,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.4,
        "tags": ["Hydrating", "Gel", "Drugstore"],
        "badges": ["Affordable"],
        "ingredients": ["Hyaluronic Acid", "Vitamin B5", "Aloe"],
        "description": "Lightweight gel that provides instant hydration.",
        "reviews": [
            {"user": "Abigail", "rating": 4, "comment": "Perfect lightweight hydration!"}
        ]
    },
    {
        "id": 41,
        "name": "Fenty Beauty Gloss Bomb Universal Lip Luminizer",
        "price": 19,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Makeup",
        "rating": 4.7,
        "tags": ["Lip Gloss", "Inclusive", "Shimmery"],
        "badges": ["Inclusive"],
        "ingredients": ["Castor Oil", "Vitamin E", "Shine Complex"],
        "description": "Universal lip gloss that enhances natural lip color.",
        "reviews": [
            {"user": "Ella", "rating": 5, "comment": "Makes my lips look amazing!"}
        ]
    },
    {
        "id": 42,
        "name": "Maybelline Lash Sensational Mascara",
        "price": 8,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Makeup",
        "rating": 4.5,
        "tags": ["Mascara", "Volumizing", "Drugstore"],
        "badges": ["Affordable"],
        "ingredients": ["Waxes", "Pigments", "Conditioners"],
        "description": "Volumizing mascara that lasts all day.",
        "reviews": [
            {"user": "Scarlett", "rating": 4, "comment": "Great volume without clumps!"}
        ]
    },
    {
        "id": 43,
        "name": "NARS Radiant Creamy Concealer",
        "price": 30,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Makeup",
        "rating": 4.8,
        "tags": ["Concealer", "Creamy", "Buildable"],
        "badges": ["Professional"],
        "ingredients": ["Peptides", "Hyaluronic Acid", "Vitamins"],
        "description": "Creamy concealer that provides natural coverage.",
        "reviews": [
            {"user": "Victoria", "rating": 5, "comment": "Blends perfectly and stays put!"}
        ]
    },
    {
        "id": 44,
        "name": "Moroccanoil Extra Volume Shampoo",
        "price": 28,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Haircare",
        "rating": 4.6,
        "tags": ["Volumizing", "Argan Oil", "Sulfate-free"],
        "badges": ["Luxury"],
        "ingredients": ["Argan Oil", "Lavender Oil", "Amino Acids"],
        "description": "Volumizing shampoo that adds body and shine.",
        "reviews": [
            {"user": "Madison", "rating": 5, "comment": "My hair feels so much fuller!"}
        ]
    },
    {
        "id": 45,
        "name": "Oribe Shampoo for Magnificent Volume",
        "price": 58,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Haircare",
        "rating": 4.9,
        "tags": ["Luxury", "Volumizing", "Color-safe"],
        "badges": ["Premium"],
        "ingredients": ["Oribe Signature Complex", "Lavender", "Sage"],
        "description": "Luxury shampoo that creates voluminous, bouncy hair.",
        "reviews": [
            {"user": "Luna", "rating": 5, "comment": "Makes my hair feel like silk!"}
        ]
    },
    {
        "id": 46,
        "name": "Briogeo Blossom & Bloom Ginseng Scalp Scrub",
        "price": 38,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Haircare",
        "rating": 4.7,
        "tags": ["Scalp Care", "Natural", "Exfoliating"],
        "badges": ["Clean"],
        "ingredients": ["Ginseng", "Sugar", "Coconut Oil"],
        "description": "Gentle scalp exfoliator that promotes healthy hair growth.",
        "reviews": [
            {"user": "Grace", "rating": 5, "comment": "My scalp feels so refreshed!"}
        ]
    },
    {
        "id": 47,
        "name": "Dior Addict Lip Glow Oil",
        "price": 35,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Makeup",
        "rating": 4.8,
        "tags": ["Lip Oil", "Luxury", "Hydrating"],
        "badges": ["Luxury"],
        "ingredients": ["Castor Oil", "Jojoba Oil", "Rosewood"],
        "description": "Luxurious oil that enhances and hydrates lips.",
        "reviews": [
            {"user": "Chloe", "rating": 5, "comment": "Makes my lips so soft and plump!"}
        ]
    },
    {
        "id": 48,
        "name": "Benefit Hoola Bronzer",
        "price": 29,
        "image": "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Makeup",
        "rating": 4.6,
        "tags": ["Bronzer", "Matte", "Buildable"],
        "badges": ["Cult Favorite"],
        "ingredients": ["Mica", "Titanium Dioxide", "Iron Oxides"],
        "description": "Matte bronzer that gives natural, sun-kissed glow.",
        "reviews": [
            {"user": "Penelope", "rating": 4, "comment": "Perfect contouring bronzer!"}
        ]
    },
    {
        "id": 49,
        "name": "Anastasia Beverly Hills Brow Wiz",
        "price": 21,
        "image": "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Makeup",
        "rating": 4.7,
        "tags": ["Brow Pencil", "Slim", "Natural"],
        "badges": ["Professional"],
        "ingredients": ["Waxes", "Pigments", "Vitamins"],
        "description": "Ultra-slim pencil for precise, natural-looking brows.",
        "reviews": [
            {"user": "Layla", "rating": 5, "comment": "Makes brow styling so easy!"}
        ]
    },
    {
        "id": 50,
        "name": "The Ordinary Caffeine Solution 5% + EGCG",
        "price": 8,
        "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
        "category": "Skincare",
        "rating": 4.6,
        "tags": ["Eye Care", "Depuffing", "Affordable"],
        "badges": ["Bestseller"],
        "ingredients": ["Caffeine", "EGCG", "Hyaluronic Acid"],
        "description": "Depuffing eye serum that reduces dark circles.",
        "reviews": [
            {"user": "Zoe", "rating": 4, "comment": "Helps with my puffy eyes!"}
        ]
    }
]

# In-memory cart (in production, use database)
cart = []

# In-memory subscriptions
subscriptions = []

@app.route('/api/products', methods=['GET'])
def get_products():
    category = request.args.get('category')
    if category and category != 'all':
        filtered_products = [p for p in products if p['category'] == category]
    else:
        filtered_products = products
    return jsonify(filtered_products)

@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = next((p for p in products if p['id'] == product_id), None)
    if product:
        return jsonify(product)
    return jsonify({"error": "Product not found"}), 404

@app.route('/api/cart', methods=['GET'])
def get_cart():
    return jsonify(cart)

@app.route('/api/cart', methods=['POST'])
def add_to_cart():
    data = request.get_json()
    product_id = data.get('product_id')
    quantity = data.get('quantity', 1)

    product = next((p for p in products if p['id'] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    # Check if already in cart
    existing_item = next((item for item in cart if item['id'] == product_id), None)
    if existing_item:
        existing_item['quantity'] += quantity
    else:
        cart.append({**product, 'quantity': quantity})

    return jsonify(cart)

@app.route('/api/cart/<int:product_id>', methods=['DELETE'])
def remove_from_cart(product_id):
    global cart
    cart = [item for item in cart if item['id'] != product_id]
    return jsonify(cart)

@app.route('/api/cart/<int:product_id>', methods=['PUT'])
def update_cart_quantity(product_id):
    data = request.get_json()
    quantity = data.get('quantity', 1)

    item = next((item for item in cart if item['id'] == product_id), None)
    if item:
        item['quantity'] = quantity
        return jsonify(cart)
    return jsonify({"error": "Item not found in cart"}), 404

@app.route('/api/checkout', methods=['POST'])
def checkout():
    # In a real app, process payment here
    global cart
    if not cart:
        return jsonify({"error": "Cart is empty"}), 400

    # Simulate successful checkout
    order_total = sum(item['price'] * item['quantity'] for item in cart)
    cart.clear()
    return jsonify({"message": "Checkout successful", "total": order_total})

@app.route('/api/subscribe', methods=['POST'])
def subscribe():
    data = request.get_json()
    email = data.get('email')
    if not email:
        return jsonify({"error": "Email is required"}), 400

    # Check if already subscribed
    if any(sub['email'] == email for sub in subscriptions):
        return jsonify({"error": "Email already subscribed"}), 400

    subscription = {
        "id": len(subscriptions) + 1,
        "email": email,
        "subscribed_at": "2024-01-01T00:00:00Z"  # In real app, use datetime
    }
    subscriptions.append(subscription)
    return jsonify({"message": "Successfully subscribed to Porto Beauty Club!", "subscription": subscription})

@app.route('/api/subscriptions', methods=['GET'])
def get_subscriptions():
    return jsonify(subscriptions)

if __name__ == '__main__':
    app.run(debug=True)