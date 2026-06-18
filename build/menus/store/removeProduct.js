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
        id: "delProductMenu"
    },
    run: (_client, interaction, _args) => __awaiter(void 0, void 0, void 0, function* () {
        const productName = interaction.values.toString();
        Product.deleteOne({ name: productName }).then((product) => __awaiter(void 0, void 0, void 0, function* () {
            if (!product)
                return yield interaction.reply({ content: `<:icons:1132362259805507774> ${productName} Product doest exist!`, ephemeral: true });
            const confirmMessage = new discord_js_1.EmbedBuilder()
                .setTitle(`<:expContextMenuDeleteMessage:1132362032084156459> ${productName} Product removed!`)
                .setDescription(`Product Removed with success!`)
                .setColor('Red');
            yield interaction.reply({
                embeds: [confirmMessage],
                ephemeral: true
            });
        })).catch((err) => {
            interaction.channel.send(err);
            console.error(err);
        });
    })
};
