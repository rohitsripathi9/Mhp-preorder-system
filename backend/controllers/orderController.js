import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = process.env.STRIPE_SECRET_KEY
    ? new Stripe(process.env.STRIPE_SECRET_KEY)
    : null;

const getFrontendUrl = (req) => {
    if (process.env.FRONTEND_URL) {
        return process.env.FRONTEND_URL.replace(/\/+$/, "");
    }
    const origin = req.headers.origin;
    if (origin) {
        return origin.replace(/\/+$/, "");
    }
    return "http://localhost:5173";
};

const placeOrder = async (req, res) => {
    const frontendUrl = getFrontendUrl(req);
    try {
        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            pickup_time: req.body.pickup_time,
            payment: false,
            customer_details: req.body.customer_details
        });

        await newOrder.save();
        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

        if (!stripe) {
            return res.json({
                success: true,
                session_url: `${frontendUrl}/verify?success=true&orderId=${newOrder._id}`
            });
        }

        const lineItems = (req.body.items || []).map((item) => ({
            price_data: {
                currency: "inr",
                product_data: { name: item.name },
                unit_amount: Math.round(Number(item.price) * 100)
            },
            quantity: item.quantity
        }));

        lineItems.push({
            price_data: {
                currency: "inr",
                product_data: { name: "Platform Fee" },
                unit_amount: 200
            },
            quantity: 1
        });

        const session = await stripe.checkout.sessions.create({
            line_items: lineItems,
            mode: "payment",
            success_url: `${frontendUrl}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${frontendUrl}/verify?success=false&orderId=${newOrder._id}`
        });

        res.json({ success: true, session_url: session.url });
    } catch (error) {
        console.error("Error placing order:", error);
        res.status(500).json({ success: false, message: error.message || "Error placing order" });
    }
};

const verifyPayment = async (req, res) => {
    const { orderId, success, pickup_time } = req.body;
    try {
        if (success === "true" || success === true) {
            const update = { payment: true };
            if (pickup_time) {
                update.pickup_time = pickup_time;
            }
            await orderModel.findByIdAndUpdate(orderId, update);
            return res.json({ success: true, message: "Paid" });
        }

        await orderModel.findByIdAndDelete(orderId);
        return res.json({ success: false, message: "Not Paid" });
    } catch (error) {
        console.error("Error verifying payment:", error);
        res.status(500).json({ success: false, message: "Error verifying payment" });
    }
};

const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ userId: req.body.userId }).sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.status(500).json({ success: false, message: "Error fetching orders" });
    }
};

const getAllOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({}).sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("Error fetching all orders:", error);
        res.status(500).json({ success: false, message: "Error fetching orders" });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, { status: req.body.status });
        res.json({ success: true, message: "Status Updated" });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).json({ success: false, message: "Error updating order status" });
    }
};

export { placeOrder, updateOrderStatus, verifyPayment, userOrders, getAllOrders };
