"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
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
});
mongoose_1.default.model('cupomkingbuilds', Cupom);
