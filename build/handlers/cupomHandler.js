"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
require("../models/Cupom");
const Cupom = mongoose_1.default.model("cupomkingbuilds");
class cupomHandler {
    createCupom(cupom, discount, timecreated, duration) {
        return __awaiter(this, void 0, void 0, function* () {
            yield Cupom.create({
                cupom: cupom,
                discount: discount,
                timecreated: timecreated,
                duration: duration,
            }).catch(console.log);
        });
    }
    getCupom(cupom) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const cupomData = yield Cupom.findOne({ cupom: cupom }).exec();
                return cupomData;
            }
            catch (error) {
                console.log(error);
                return null;
            }
        });
    }
    deleteCupom(cupom) {
        return __awaiter(this, void 0, void 0, function* () {
            yield Cupom.deleteOne({ cupom: cupom }).catch(console.log);
        });
    }
    getCupomList() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const cupomDataList = yield Cupom.find().exec();
                return cupomDataList;
            }
            catch (error) {
                console.log(error);
                return null;
            }
        });
    }
}
exports.default = cupomHandler;
