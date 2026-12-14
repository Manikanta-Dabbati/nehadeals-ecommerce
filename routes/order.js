// routes/order.js
import express from 'express';
import jwt from 'jsonwebtoken';
import Order from '../models/Order.js';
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

const managerProtect = (req, res, next) => {
    if (req.isManager) {
        next();
    } else {
        res.status(403).json({ message: 'Forbidden: Managers only' });
    }
};

router.post('/', protect, async (req, res) => {
    const { items, totalAmount } = req.body;
    if (!items || items.length === 0) {
        res.status(400).json({ message: 'No items in cart' });
        return;
    }
    try {
        const order = new Order({
            user: req.user,
            items,
            totalAmount
        });
        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/my', protect, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/all', protect, managerProtect, async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'name email');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;