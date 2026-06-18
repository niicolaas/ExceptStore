"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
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
});
mongoose_1.default.model('storedatakingbuilds', StoreData);
