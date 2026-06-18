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
require("../../models/Product");
const discord_js_1 = require("discord.js");
const Product = mongoose_1.default.model("productkingbuilds");
exports.default = {
    data: {
        id: 'downloadBtn'
    },
    run: (_client, interaction, args) => __awaiter(void 0, void 0, void 0, function* () {
        Product.findOne({ name: args[0] }).then((product) => __awaiter(void 0, void 0, void 0, function* () {
            const downloadMessage = new discord_js_1.EmbedBuilder()
                .setTitle(`<:expAttachment:1132361932599472149> ${args[0]} Map download`)
                .setDescription(`Don't send this to anyone or you get a ban in our store!`)
                .setColor(product.color);
            yield interaction.reply({ content: `||${product.download}||`, embeds: [downloadMessage], ephemeral: true });
        })).catch((err) => {
            console.log(err);
        });
    })
};
