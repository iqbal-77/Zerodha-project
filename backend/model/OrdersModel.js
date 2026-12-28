const { model } = require("mongoose");
const { OrdersSchema } = require("../schemas/OrdersSchema.js")

const OrdersModel = new model("watchlist", OrdersSchema);


module.exports ={ OrdersModel };