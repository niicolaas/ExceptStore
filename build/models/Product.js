"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
const uuid_1 = require("uuid");
const Product = new Schema({
    id: {
        type: String,
        default: uuid_1.v4,
    },
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    builder: {
        type: String,
        required: true,
    },
    isunique: {
        type: Boolean,
        required: true,
        default: false,
    },
    pricereal: {
        type: String,
        required: true,
    },
    pricedollar: {
        type: String,
        required: true,
    },
    dimensions: {
        type: String,
        required: true,
    },
    download: {
        type: String,
        required: true,
    },
    color: {
        type: String,
    },
    image: {
        type: String,
        required: true,
    },
    messageid: {
        type: String,
    },
});
mongoose_1.default.model("productkingbuilds", Product);
