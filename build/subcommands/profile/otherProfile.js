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
const discord_js_1 = require("discord.js");
const customerHandler_1 = __importDefault(require("../../handlers/customerHandler"));
exports.default = (interaction, user) => __awaiter(void 0, void 0, void 0, function* () {
    const clientEmbed = new discord_js_1.EmbedBuilder()
        .setTitle(`<:members:1132350885201195008> ${user.username}'s Profile`)
        .setDescription(`Store profile and account history for ${user.username}.`)
        .setThumbnail(user.displayAvatarURL({ size: 1024 }))
        .setColor("Aqua")
        .setTimestamp()
        .setFooter({
        text: `Requested by ${interaction.user.username}`,
        iconURL: interaction.user.displayAvatarURL()
    });
    try {
        const clientService = new customerHandler_1.default();
        let client = yield clientService.getCustomerById(user.id);
        if (!client)
            client = yield clientService.createCustomer(user.id);
        clientEmbed.addFields({
            name: `<:nitroboost:1132362977597718528> Customer Rank`,
            value: `\`${client.rank}\``,
            inline: true
        }, {
            name: `<:livro:1124067809115246722> Total Purchases`,
            value: `\`${client.boughts}\``,
            inline: true
        }, {
            name: `<:Dinheiro:1132363035290374154> Money Spent`,
            value: `\`$${client.moneyInvested}\``,
            inline: true
        });
        yield interaction.reply({ embeds: [clientEmbed] });
    }
    catch (error) {
        console.log(error);
    }
});
