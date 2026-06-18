import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Cupom = new Schema({
    cupom: {
        type: String,
        require: true
    },
    discount: {
        type: Number,
        require: true
    },
    timecreated: {
        type: Number,
        require: true
    }, 
    duration: {
        type: Number,
        require: true
    }
})

mongoose.model('cupomkingbuilds', Cupom);