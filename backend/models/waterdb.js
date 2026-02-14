const mongoose = require("mongoose");

const waterSchema = new mongoose.Schema({
        state : {type : String,index : true},
        district : {type : String,index : true},
        block : String,
        village : String,

        location: {
            type: { type: String, default: "Point" },
            coordinates: [Number]  // [lng, lat]
        },

        date: { type: Date, index: true },
        waterLevel: Number,
        status: String,
        year: Number,
        trend: String
});

waterSchema.index({location : "2dsphere"});

module.exports = mongoose.model("waterLevel",waterSchema);