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
const mercadopago_1 = require("mercadopago");
const dotenv_1 = require("dotenv");
const paymentApproved_1 = __importDefault(require("./paymentApproved"));
(0, dotenv_1.config)();
const client = new mercadopago_1.MercadoPagoConfig({
    accessToken: process.env.MP_TOKEN,
    options: { timeout: 1200000 },
});
const payment = new mercadopago_1.Payment(client);
exports.default = (client, ticketChannelId, paymentId, product) => __awaiter(void 0, void 0, void 0, function* () {
    const interval = setInterval(() => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const response = yield payment.get({ id: paymentId });
            const status = response.status; // e.g., "pending", "approved", "rejected"
            const createdAt = new Date(response.date_created);
            const now = new Date();
            const diffInMinutes = (now.getTime() - createdAt.getTime()) / 60000;
            console.log(`Payment Status: ${status}`);
            if (status === "rejected" || diffInMinutes > 20) {
                yield payment.cancel({ id: paymentId });
                console.log(`Pagamento ${paymentId} cancelado devido a timeout ou rejeição.`);
                clearInterval(interval); // Stop checking once canceled
            }
            else if (status === "approved") {
                yield (0, paymentApproved_1.default)(ticketChannelId, product, client);
                console.log(`Pagamento ${paymentId} aprovado.`);
                clearInterval(interval); // Stop checking once approved
            }
        }
        catch (error) {
            console.error("Erro ao buscar ou cancelar pagamento:", error);
            clearInterval(interval); // Stop in case of a fatal error
        }
    }), 5000);
});
