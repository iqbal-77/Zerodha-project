const express = require("express");
const app = express();
require("dotenv").config();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser")
const axios = require("axios");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGODB_URL;
const authRoute = require("./Routes/AuthRoute.js");



const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.DASHBOARD_URL,
  "http://localhost:3000",
];

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.options(/.*/, cors(corsOptions));
app.use(cookieParser());
app.use(express.json());

//Routes
app.use("/", authRoute);

// models
const { HoldingsModel } = require("./model/HoldingsModel.js");
const { PositionsModel } = require("./model/PositionsModel.js");
const { OrdersModel } = require("./model/OrdersModel.js")
  
app.get("/allHoldings", async(req, res)=>{
    let allHoldings = await HoldingsModel.find({}); 
    res.json({ allHoldings });
});

app.get("/allPositions", async(req, res)=>{
    let allPositions = await PositionsModel.find({});
    res.json({ allPositions });
});

app.post("/newOrder", async(req, res)=>{
    let newOrder = new OrdersModel({
        name: req.body.name,
        qty : req.body.qty,
        price: req.body.price,
        mode : req.body.mode,
    });

    await newOrder.save();

    res.send("Order Saved!");
})


mongoose
  .connect(uri)
  .then(() => console.log("MongoDB is  connected successfully"))
  .catch((err) => console.error(err));


app.listen(PORT, ()=>{
    console.log("App started!");
});

