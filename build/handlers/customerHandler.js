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
require("../models/Customer");
const ClientData = mongoose_1.default.model("customerkingbuilds");
class clientHandler {
    createCustomer(customerid) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield ClientData.create({ customerid: customerid }).catch(console.log);
        });
    }
    getCustomerById(customerid) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const client = yield ClientData.findOne({ customerid: customerid });
                return client;
            }
            catch (error) {
                console.log(error);
                const newClient = yield this.createCustomer(customerid);
                return newClient;
            }
        });
    }
    getCustomersByBoughts(boughts) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const clients = yield ClientData.find({ boughts: boughts });
                return clients;
            }
            catch (error) {
                console.log(error);
                return null;
            }
        });
    }
    getCustomersByRank(rank) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const clients = yield ClientData.find({ rank: rank });
                return clients;
            }
            catch (error) {
                console.log(error);
                return null;
            }
        });
    }
}
exports.default = clientHandler;
