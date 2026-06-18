import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Customer = new Schema({
    customerid: {
        type: String,
        required: true
    },
    boughts: {
        type: Number,
        required: true,
        default: 0
    },
    moneyInvested: {
        type: Number,
        required: true,
        default: 0
    },
    rank: {
        type: String,
        required: true,
        default: "Customer"
    }
})

mongoose.model('customerkingbuilds', Customer);