import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

const placeOrder = async(req,res)=>{
    try {
        const {userId, items,amount,address}=req.body;
        //const userId = req.userId;
        const orderData={
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success: true, message:"order Placed"})

    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})
    }
}

const placeOrderStripe = async(req,res)=>{
    try {
        const {userId, items,amount,address}=req.body;
        const orderData={
            userId,
            items,
            address,
            amount,
            paymentMethod: "stripe",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success: true, message:"order Placed"})

    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})
    }
}

const placeOrderRazorpay = async(req,res)=>{
    try {
        const {userId, items,amount,address}=req.body;
        const orderData={
            userId,
            items,
            address,
            amount,
            paymentMethod: "razorpay",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success: true, message:"order Placed"})

    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})
    }
}

// all orders data for admin panel
const allOrders = async(req,res)=>{
    try {
        //const {userId}=req.body
        const orders=await orderModel.find({})
        res.json({success:true,orders})
    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})
    }
}

//user order data for fronten
const userOrders = async(req,res)=>{
    try {
        const {userId}=req.body
        const orders=await orderModel.find({userId})
        res.json({success:true,orders})
    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})
    }
}

//update order status from admin panel
const updateStatus = async(req,res)=>{
    try {
        const {orderId,status}= req.body
        await orderModel.findByIdAndUpdate(orderId,{status})
        res.json({success:true, message: 'Status Updated'})
    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})
    }
}

export {placeOrder, placeOrderRazorpay, placeOrderStripe,allOrders,userOrders, updateStatus}