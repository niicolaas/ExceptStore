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
const dotenv_1 = require("dotenv");
const mercadopago_1 = require("mercadopago");
//import fs from "fs";
const discord_js_1 = require("discord.js");
const uuid_1 = require("uuid");
const pixPaymentVerifier_1 = __importDefault(require("./pixPaymentVerifier"));
const paymentsHandler_1 = __importDefault(require("../handlers/paymentsHandler"));
const productsHandler_1 = __importDefault(require("../handlers/productsHandler"));
(0, dotenv_1.config)();
exports.default = (clientDc, interaction, price, name) => __awaiter(void 0, void 0, void 0, function* () {
    // Step 2: Initialize the client object
    const client = new mercadopago_1.MercadoPagoConfig({
        accessToken: `${process.env.MP_TOKEN}`,
        options: { timeout: 1200000 },
    });
    // Step 3: Initialize the API object
    const payment = new mercadopago_1.Payment(client);
    // Step 4: Create the request object
    const body = {
        transaction_amount: price,
        description: `${name}`,
        payment_method_id: "pix",
        payer: {
            email: "test@gmail.com",
        },
    };
    // Step 5: Create request options object - Optional
    const requestOptions = { idempotencyKey: (0, uuid_1.v4)() };
    // Step 6: Make the request
    payment
        .create({ body, requestOptions })
        .then((response) => __awaiter(void 0, void 0, void 0, function* () {
        console.log(response);
        const qrCodeBase64 = response.point_of_interaction.transaction_data.qr_code_base64;
        const paymentId = response.id;
        // Substitua 'suaImagemBase64Aqui' pelo seu código base64 real
        const base64Image = qrCodeBase64;
        // Crie um Buffer a partir do código base64
        const buffer = Buffer.from(base64Image, "base64");
        // Salve o Buffer como um arquivo local (opcional)
        //fs.writeFileSync("imagem.png", buffer);
        const paymentMessage = new discord_js_1.EmbedBuilder()
            .setTitle("<:Sugesto:1132363314849120376> Pagamento por Pix")
            .setDescription("Efetue o pagamento com as informações abaixo:")
            .setFields({
            name: "<:Dinheiro:1132363035290374154> Valor: ",
            value: `${price}`,
        }, {
            name: "<:pix:1173790150506070126> Pix Copia e Cola: ",
            value: `${response.point_of_interaction.transaction_data.qr_code}`,
        })
            .setImage("attachment://imagem.png")
            .setColor("#50C878")
            .setTimestamp();
        // Envie a imagem no canal
        yield interaction.channel.send({
            embeds: [paymentMessage],
            files: [{ attachment: buffer, name: "imagem.png" }],
        });
        const paymentService = new paymentsHandler_1.default();
        const productService = new productsHandler_1.default();
        const product = yield productService.getProductByName(name);
        yield paymentService.createPayment(interaction.user.id, paymentId, interaction.channel.id, product === null || product === void 0 ? void 0 : product.id);
        if (!product)
            return;
        yield (0, pixPaymentVerifier_1.default)(clientDc, interaction.channel.id, paymentId, product);
    }))
        .catch(console.log);
});
