// routes/product.js
import express from 'express';
import jwt from 'jsonwebtoken';
import Product from '../models/Product.js';
import User from '../models/User.js';

const router = express.Router();

const protect = (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded.id;
            req.isManager = decoded.isManager;
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const products = [
    { name: 'Basmati Rice (1kg)', price: 120.00, imageUrl: 'assets/Rice.jpg', category: 'Groceries & Essentials', description: 'Long-grain Basmati rice known for its fragrance and delicate flavour.', rating: 4.2, reviews: [{ author: 'Sunita P.', text: 'Excellent quality for biryani!' }, { author: 'Rohan K.', text: 'A staple in our household now.' }, { author: 'Meera J.', text: 'Packaging was good and delivery was on time.' }] },
    { name: 'Whole Wheat Flour (5kg)', price: 250.00, imageUrl: 'assets/Flour.jpg', category: 'Groceries & Essentials', description: 'Freshly milled whole wheat atta, perfect for soft rotis and chapatis.', rating: 4.9, reviews: [{ author: 'Rajesh K.', text: 'Very soft rotis.' }, { author: 'Vivek T.', text: 'The quality is consistently great.' }, { author: 'Aisha P.', text: 'Highly recommended to everyone.' }, { author: 'Karan V.', text: 'Good quality product, very satisfied.' }] },
    { name: 'Toor Dal (1kg)', price: 140.00, imageUrl: 'assets/Dal.jpg', category: 'Groceries & Essentials', description: 'High-quality Toor Dal, rich in protein and essential nutrients.', rating: 3.8, reviews: [{ author: 'Priya S.', text: 'Good quality product, very satisfied.' }, { author: 'Arjun M.', text: 'Value for money. Will buy again.' }] },
    { name: 'Sunflower Oil (1L)', price: 180.00, imageUrl: 'assets/Oil.jpg', category: 'Groceries & Essentials', description: 'Refined sunflower oil, light and healthy for everyday cooking.', rating: 4.5, reviews: [{ author: 'Anjali M.', text: 'Good for daily cooking.' }, { author: 'Diya G.', text: 'Exactly what I was looking for.' }, { author: 'Aditya N.', text: 'Decent product for the price.' }, { author: 'Sneha R.', text: 'Fresh and tasty, just as expected.' }] },
    { name: 'Turmeric Powder (200g)', price: 50.00, imageUrl: 'assets/Spices.jpg', category: 'Groceries & Essentials', description: 'Pure and aromatic turmeric powder with high curcumin content.', rating: 5.0, reviews: [{ author: 'Karan V.', text: 'The quality is consistently great.' }, { author: 'Meera J.', text: 'Highly recommended to everyone.' }] },
    { name: 'Tata Salt (1kg)', price: 25.00, imageUrl: 'assets/Salt.jpg', category: 'Groceries & Essentials', description: 'Iodized salt for your daily needs.', rating: 4.8, reviews: [{ author: 'Aisha P.', text: 'A staple in our household now.' }, { author: 'Vivek T.', text: 'Good quality product, very satisfied.' }, { author: 'Pooja G.', text: 'Exactly what I was looking for.' }] },
    { name: 'Sugar (1kg)', price: 45.00, imageUrl: 'assets/Sugar.jpg', category: 'Groceries & Essentials', description: 'Refined crystal sugar for your beverages and sweets.', rating: 3.2, reviews: [{ author: 'Amit B.', text: 'Could be better, but it\'s okay.' }, { author: 'Swati R.', text: 'Decent product for the price.' }] },
    { name: 'Tata Tea Gold (500g)', price: 280.00, imageUrl: 'assets/Tea.jpg', category: 'Groceries & Essentials', description: 'A perfect blend of long leaves and CTC for a rich and aromatic tea experience.', rating: 4.9, reviews: [{ author: 'Vikram S.', text: 'My morning starts with this tea.' }, { author: 'Rohan K.', text: 'Highly recommended to everyone.' }, { author: 'Priya S.', text: 'The quality is consistently great.' }, { author: 'Aditya N.', text: 'Value for money. Will buy again.' }, { author: 'Anjali M.', text: 'Good quality product, very satisfied.' }] },
    { name: 'Parle-G Biscuits', price: 10.00, imageUrl: 'assets/Biscuits.jpg', category: 'Groceries & Essentials', description: 'The classic glucose biscuits, loved by all ages.', rating: 5.0, reviews: [{ author: 'Everyone', text: 'An undisputed classic!' }, { author: 'Arjun M.', text: 'Perfect with tea.' }, { author: 'Diya G.', text: 'A staple in our household now.' }] },
    { name: 'Amul Fresh Milk (500ml)', price: 28.00, imageUrl: 'assets/Milk.jpg', category: 'Dairy & Bakery', description: 'Pasteurised toned milk, a great source of calcium.', rating: 4.7, reviews: [{ author: 'Sneha R.', text: 'Fresh and tasty, just as expected.' }, { author: 'Sunita P.', text: 'Good quality product, very satisfied.' }] },
    { name: 'Fresh Paneer (200g)', price: 80.00, imageUrl: 'assets/Paneer.jpg', category: 'Dairy & Bakery', description: 'Soft and fresh cottage cheese, perfect for Indian curries.', rating: 4.8, reviews: [{ author: 'Pooja G.', text: 'Very soft and tasty.' }, { author: 'Rajesh K.', text: 'Value for money. Will buy again.' }, { author: 'Vikram S.', text: 'The quality is consistently great.' }] },
    { name: 'Amul Butter (100g)', price: 55.00, imageUrl: 'assets/Butter.jpg', category: 'Dairy & Bakery', description: 'The delicious taste of Amul butter for your toast and parathas.', rating: 4.9, reviews: [{ author: 'Meera J.', text: 'A staple in our household now.' }, { author: 'Amit B.', text: 'Good quality product, very satisfied.' }] },
    { name: 'Brown Bread', price: 40.00, imageUrl: 'assets/Bread.jpg', category: 'Dairy & Bakery', description: 'Healthy and wholesome brown bread, ideal for sandwiches.', rating: 3.5, reviews: [{ author: 'Neha V.', text: 'Decent product for the price.' }, { author: 'Karan V.', text: 'Could be better, but it\'s okay.' }, { author: 'Swati R.', text: 'Fresh and tasty, just as expected.' }] },
    { name: 'Banana (6 pcs)', price: 40.00, imageUrl: 'assets/Banana.jpg', category: 'Fruits & Vegetables', description: 'Fresh and ripe bananas, a great source of energy.', rating: 4.6, reviews: [{ author: 'Aditya N.', text: 'Fresh and tasty, just as expected.' }, { author: 'Aisha P.', text: 'Good quality product, very satisfied.' }] },
    { name: 'Tomato (1kg)', price: 30.00, imageUrl: 'assets/Tomato.jpg', category: 'Fruits & Vegetables', description: 'Juicy and red tomatoes for your salads and curries.', rating: 3.4, reviews: [{ author: 'Priya S.', text: 'Could be better, but it\'s okay.' }] },
    { name: 'Onion (1kg)', price: 35.00, imageUrl: 'assets/Onion.jpg', category: 'Fruits & Vegetables', description: 'Fresh onions, an essential ingredient in Indian cooking.', rating: 4.5, reviews: [{ author: 'Amit B.', text: 'Good quality onions.' }, { author: 'Sunita P.', text: 'A staple in our household now.' }, { author: 'Rohan K.', text: 'Value for money. Will buy again.' }] },
    { name: 'Potato (1kg)', price: 25.00, imageUrl: 'assets/Potato.jpg', category: 'Fruits & Vegetables', description: 'Versatile potatoes for all your cooking needs.', rating: 4.1, reviews: [{ author: 'Vivek T.', text: 'Good quality product, very satisfied.' }, { author: 'Anjali M.', text: 'Exactly what I was looking for.' }] },
    { name: 'Lifebuoy Soap (125g)', price: 30.00, imageUrl: 'assets/Soap.jpg', category: 'Personal Care & Hygiene', description: 'Total 10 germ protection soap for you and your family.', rating: 4.7, reviews: [{ author: 'Arjun M.', text: 'A staple in our household now.' }, { author: 'Diya G.', text: 'Value for money. Will buy again.' }] },
    { name: 'Clinic Plus Shampoo (175ml)', price: 95.00, imageUrl: 'assets/Shampoo.jpg', category: 'Personal Care & Hygiene', description: 'With milk protein for healthy and strong hair.', rating: 4.0, reviews: [{ author: 'Sneha R.', text: 'Good quality product, very satisfied.' }, { author: 'Pooja G.', text: 'Decent product for the price.' }] },
    { name: 'Colgate Toothpaste (100g)', price: 55.00, imageUrl: 'assets/Toothpaste.jpg', category: 'Personal Care & Hygiene', description: 'Complete oral care for strong teeth and fresh breath.', rating: 4.8, reviews: [{ author: 'Swati R.', text: 'A trusted brand.' }, { author: 'Rajesh K.', text: 'Highly recommended to everyone.' }, { author: 'Meera J.', text: 'The quality is consistently great.' }] },
    { name: 'Surf Excel Detergent (1kg)', price: 150.00, imageUrl: 'assets/Detergent.jpg', category: 'Household Essentials', description: 'Tough stain removal for your laundry.', rating: 4.8, reviews: [{ author: 'Vikram S.', text: 'The quality is consistently great.' }, { author: 'Neha V.', text: 'Value for money. Will buy again.' }] },
    { name: 'Vim Dishwash Liquid (500ml)', price: 105.00, imageUrl: 'assets/Dishwash.jpg', category: 'Household Essentials', description: 'Removes tough grease and leaves utensils sparkling clean.', rating: 4.7, reviews: [{ author: 'Karan V.', text: 'Good quality product, very satisfied.' }, { author: 'Priya S.', text: 'A staple in our household now.' }, { author: 'Aditya N.', text: 'Exactly what I was looking for.' }] },
    { name: 'Pampers Diapers (M, 20pcs)', price: 350.00, imageUrl: 'assets/Diapers.jpg', category: 'Baby & Kids', description: 'Soft and comfortable diapers for your baby\'s delicate skin.', rating: 4.9, reviews: [{ author: 'Neha V.', text: 'Very absorbent and soft.' }, { author: 'Aisha P.', text: 'Highly recommended to everyone.' }, { author: 'Rohan K.', text: 'The quality is consistently great.' }] },
    { name: 'Johnson\'s Baby Soap (100g)', price: 70.00, imageUrl: 'assets/BabySoap.jpg', category: 'Baby & Kids', description: 'Mild and gentle soap, perfect for baby\'s bath time.', rating: 4.3, reviews: [{ author: 'Diya G.', text: 'Good quality product, very satisfied.' }, { author: 'Arjun M.', text: 'Decent product for the price.' }] },
    { name: 'Maggi Noodles (70g)', price: 14.00, imageUrl: 'assets/Noodles.jpg', category: 'Beverages & Packaged Foods', description: 'Your favorite 2-minute masala noodles.', rating: 4.9, reviews: [{ author: 'Vivek T.', text: 'A staple in our household now.' }, { author: 'Sneha R.', text: 'Exactly what I was looking for.' }, { author: 'Anjali M.', text: 'Value for money. Will buy again.' }] },
    { name: 'Lays Chips (Classic)', price: 20.00, imageUrl: 'assets/Chips.jpg', category: 'Beverages & Packaged Foods', description: 'Classic salted potato chips, a perfect snack.', rating: 4.7, reviews: [{ author: 'Sunita P.', text: 'Good quality product, very satisfied.' }, { author: 'Rajesh K.', text: 'Fresh and tasty, just as expected.' }] },
    { name: 'Dettol Antiseptic (125ml)', price: 80.00, imageUrl: 'assets/Antiseptic.jpg', category: 'Health & Wellness', description: 'Trusted antiseptic liquid for first aid and personal hygiene.', rating: 4.9, reviews: [{ author: 'Pooja G.', text: 'A staple in our household now.' }, { author: 'Vikram S.', text: 'Highly recommended to everyone.' }] },
    { name: 'Band-Aid (20 strips)', price: 40.00, imageUrl: 'assets/Band-Aid.jpg', category: 'Health & Wellness', description: 'Waterproof adhesive bandages for cuts and scrapes.', rating: 4.4, reviews: [{ author: 'Amit B.', text: 'Exactly what I was looking for.' }, { author: 'Swati R.', text: 'Value for money. Will buy again.' }, { author: 'Meera J.', text: 'Good quality product, very satisfied.' }] },
    { name: 'Crispy French Fries', price: 99.00, imageUrl: 'assets/Fries.jpg', category: 'Snacks & Fast Food', description: 'Golden, crispy potato fries served with a side of ketchup.', rating: 4.5, reviews: [{ author: 'Rohan K.', text: 'Perfectly crispy!' }, { author: 'Anjali M.', text: 'My kids love these.' }] },
    { name: 'Veg Spring Rolls (4 pcs)', price: 120.00, imageUrl: 'assets/SpringRoll.webp', category: 'Snacks & Fast Food', description: 'Crispy fried rolls stuffed with fresh vegetables.', rating: 4.3, reviews: [{ author: 'Priya S.', text: 'The filling is delicious.' }, { author: 'Vivek T.', text: 'A great evening snack.' }] },
    { name: 'Crispy Chicken Bucket (8 pcs)', price: 499.00, imageUrl: 'assets/ChickenBucket.jpg', category: 'Snacks & Fast Food', description: 'Juicy and crispy fried chicken, a perfect party snack.', rating: 4.8, reviews: [{ author: 'Karan V.', text: 'Tastes just like KFC, maybe even better!' }, { author: 'Aisha P.', text: 'The whole family enjoyed it.' }] },
    { name: 'Classic Veggie Burger', price: 150.00, imageUrl: 'assets/VegBurger.jpg', category: 'Snacks & Fast Food', description: 'A delicious vegetable patty in a soft bun with lettuce and mayo.', rating: 4.4, reviews: [{ author: 'Sneha R.', text: 'A very satisfying veggie burger.' }, { author: 'Rajesh K.', text: 'Good value for the price.' }] },
    { name: 'Spicy Chicken Burger', price: 180.00, imageUrl: 'assets/ChickenBurger.jpg', category: 'Snacks & Fast Food', description: 'A spicy chicken fillet in a toasted bun with special sauces.', rating: 4.6, reviews: [{ author: 'Vikram S.', text: 'Perfectly spicy and juicy.' }, { author: 'Diya G.', text: 'My new favourite burger.' }] },
    { name: 'Chocolate Ice Cream (500ml)', price: 250.00, imageUrl: 'assets/IceCream.webp', category: 'Snacks & Fast Food', description: 'Rich and creamy chocolate ice cream for the perfect dessert.', rating: 4.9, reviews: [{ author: 'Meera J.', text: 'So creamy and chocolaty!' }, { author: 'Amit B.', text: 'Finished the whole tub in one sitting!' }] },
    { name: 'Cadbury Dairy Milk Silk', price: 75.00, imageUrl: 'assets/DairyMilk.jpg', category: 'Snacks & Fast Food', description: 'Indulge in the rich, smooth, and creamy chocolate experience.', rating: 5.0, reviews: [{ author: 'Sunita P.', text: 'The best chocolate ever.' }, { author: 'Arjun M.', text: 'You can never go wrong with Silk.' }] },
    { name: 'Nestle KitKat (4 Fingers)', price: 30.00, imageUrl: 'assets/KitKat.jpg', category: 'Snacks & Fast Food', description: 'Have a break, have a KitKat. Crispy wafer fingers covered with milk chocolate.', rating: 4.8, reviews: [{ author: 'Pooja G.', text: 'The perfect crunchy snack.' }, { author: 'Aditya N.', text: 'A classic for a reason.' }] },
    { name: 'Hocco Hazelnut Mudslide Ice Cream Cone (135 ml)', price: 73.00, imageUrl: 'assets/Hocco.webp', category: 'Snacks & Fast Food', description: 'A rich and creamy hazelnut-flavored ice cream with a crunchy cone, drizzled with chocolate for the perfect indulgence.', rating: 5.0, reviews: [{ author: 'Sneha D.', text: 'Deliciously creamy and satisfying!' }, { author: 'Ammulu 🐷.', text: 'Loved the hazelnut flavor, will buy again.' }] },
    { name: 'KFC Chicken Bucket (6 pcs)', price: 499.00, imageUrl: 'assets/KFC-Bucket.jpg', category: 'Snacks & Fast Food', description: 'Crispy, golden-fried chicken pieces with KFC’s signature secret herbs and spices, served hot and crunchy.', rating: 4.7, reviews: [{ author: 'Sneha D.', text: 'Crispy and flavorful, just like in the store!' }, { author: 'chinnari.', text: 'Perfect for sharing with family and friends.' }] }
];

const seedProducts = async () => {
    try {
        await Product.deleteMany({});
        await Product.insertMany(products);
        console.log('Product data seeded successfully!');
    } catch (error) {
        console.error('Error seeding product data:', error);
    }
};

router.get('/', async (req, res) => {
    try {
        const products = await Product.find({});
        if (products.length === 0) {
            await seedProducts();
            const seededProducts = await Product.find({});
            return res.json(seededProducts);
        }
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

router.post('/:id/reviews', protect, async (req, res) => {
    const { rating, text } = req.body;
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            const user = await User.findById(req.user);
            const review = {
                author: user.name,
                rating: Number(rating),
                text,
            };
            product.reviews.push(review);
            product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;
            await product.save();
            res.status(201).json({ message: 'Review added successfully' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;