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
exports.default = (interaction) => __awaiter(void 0, void 0, void 0, function* () {
    const menu = new discord_js_1.StringSelectMenuBuilder()
        .setCustomId('delProductMenu')
        .setPlaceholder('Select map to remove');
    Product.find().then((product) => __awaiter(void 0, void 0, void 0, function* () {
        if (product.length === 0) {
            menu.setCustomId('noproduct');
            menu.setPlaceholder('None product defined');
            menu.setOptions({
                label: `None product defined`,
                description: 'No products',
                value: 'no_product'
            });
        }
        for (var i = 0; i < product.length; i++) {
            menu.addOptions({
                label: `${product[i].name}`,
                description: `Click to select`,
                value: `${product[i].name}`,
                emoji: `<:expContextMenuDeleteMessage:1132362032084156459>`
            });
        }
        yield interaction.reply({
            ephemeral: true,
            content: `<a:config:1132350551770804254> ${interaction.user} Select map to remove`,
            components: [new discord_js_1.ActionRowBuilder().addComponents(menu)]
        });
    })).catch((err) => {
        console.log(err);
    });
});
