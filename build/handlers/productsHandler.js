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
require("../models/Product");
const discord_js_1 = require("discord.js");
const jConfig_1 = __importDefault(require("../config/jConfig"));
const Product = mongoose_1.default.model("productkingbuilds");
class productsHandler {
    createProduct(name, description, builder, isunique, pricereal, pricedollar, dimensions, download, color, image) {
        return __awaiter(this, void 0, void 0, function* () {
            Product.create({
                name: name,
                description: description,
                builder: builder,
                isunique: isunique,
                pricereal: pricereal,
                pricedollar: pricedollar,
                dimensions: dimensions,
                download: download,
                color: color,
                image: image,
            }).catch(console.log);
        });
    }
    editProductMessageIdByName(productname, messageid) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const product = yield this.getProductByName(productname);
                if (!product)
                    return;
                product.messageid = messageid;
                product.save();
            }
            catch (error) {
                console.log(error);
            }
        });
    }
    getProductByName(productname) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const product = Product.findOne({ name: productname }).exec();
                return product;
            }
            catch (error) {
                console.log(error);
                return null;
            }
        });
    }
    getProductById(productid) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const product = Product.findOne({ id: productid }).exec();
                return product;
            }
            catch (error) {
                console.log(error);
                return null;
            }
        });
    }
    getProductByMessageId(messageid) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const product = Product.findOne({ messageid: messageid }).exec();
                return product;
            }
            catch (error) {
                console.log(error);
                return null;
            }
        });
    }
    deleteProductByName(productname) {
        return __awaiter(this, void 0, void 0, function* () {
            Product.deleteOne({ name: productname }).catch(console.log);
        });
    }
    deleteProductByMessageId(messageid) {
        return __awaiter(this, void 0, void 0, function* () {
            Product.deleteOne({ messageid: messageid }).catch(console.log);
        });
    }
    deleteProductMessage(client, messageid) {
        return __awaiter(this, void 0, void 0, function* () {
            const channel = (yield client.channels.fetch(jConfig_1.default.json.channels.storeChannel));
            const message = yield channel.messages.fetch(messageid);
            yield message.delete();
        });
    }
    sendProduct(client, channel, product) {
        return __awaiter(this, void 0, void 0, function* () {
            const closeTicketBtn = new discord_js_1.ButtonBuilder()
                .setCustomId(`closeTicket`)
                .setLabel(`Fechar ticket`)
                .setStyle(discord_js_1.ButtonStyle.Danger);
            yield channel.send({
                content: ` Boa! Pagamento aprovado, aqui está o seu link para download(não compartilhe com ninguém): ||${product.download}||`,
                components: [
                    new discord_js_1.ActionRowBuilder().addComponents(closeTicketBtn),
                ],
            });
            if (product === null || product === void 0 ? void 0 : product.isunique) {
                yield this.deleteProductByMessageId(product.messageid);
                yield this.deleteProductMessage(client, product === null || product === void 0 ? void 0 : product.messageid);
            }
        });
    }
}
exports.default = productsHandler;
