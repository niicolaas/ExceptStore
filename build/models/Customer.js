"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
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
});
mongoose_1.default.model('customerkingbuilds', Customer);
