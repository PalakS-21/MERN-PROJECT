const express = require("express")
const router = express.Router()

const Ride = require("../models/Ride")

// LOGIN
router.post("/login", async (req,res)=>{

const {name,phone} = req.body

res.json({
success:true,
name,
phone
})

})

// BOOK RIDE
router.post("/book", async (req,res)=>{

const ride = new Ride(req.body)

await ride.save()

res.json({
success:true,
ride
})

})

// GET RIDES
router.get("/rides", async(req,res)=>{

const rides = await Ride.find().sort({date:-1})

res.json(rides)

})

module.exports = router