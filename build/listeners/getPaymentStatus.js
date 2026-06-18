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
Object.defineProperty(exports, "__esModule", { value: true });
const mercadopago_1 = require("mercadopago");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const client = new mercadopago_1.MercadoPagoConfig({
    accessToken: process.env.MP_TOKEN,
    options: { timeout: 1200000 },
});
const payment = new mercadopago_1.Payment(client);
exports.default = (paymentId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const response = yield payment.get({ id: paymentId });
        return response.status; // Status do pagamento (e.g., "pending", "approved", "rejected")
    }
    catch (error) {
        console.error("Erro ao buscar pagamento:", error);
        return null;
    }
});
