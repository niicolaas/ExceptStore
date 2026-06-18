import mongoose from "mongoose";
const Schema = mongoose.Schema;

const StoreData = new Schema({
    year: {
        type: Number,
        required: true
    },
    month: {
        type: Number,
        required: true
    },
    totalearned: {
        type: Number,
        required: true,
        default: 0
    },
    purchases: {
        type: Number,
        required: true,
        default: 0
    }
})

mongoose.model('storedatakingbuilds', StoreData);