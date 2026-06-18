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
require("../../models/Customer");
require("../../models/StoreData");
const discord_js_1 = require("discord.js");
const Product = mongoose_1.default.model("productkingbuilds");
const Customer = mongoose_1.default.model("customerkingbuilds");
const StoreData = mongoose_1.default.model("storedatakingbuilds");
exports.default = (interaction) => __awaiter(void 0, void 0, void 0, function* () {
    const channel = interaction.channel;
    const channelName = channel.name.split('-');
    if (!channel.name.includes('purchase'))
        return interaction.reply({ content: `<:icons:1132362259805507774> Execute this command on purchase channel!` });
    Product.findOne({ name: channelName[2] }).then((product) => __awaiter(void 0, void 0, void 0, function* () {
        if (!product)
            return yield interaction.reply({ content: `<:icons:1132362259805507774> The **${channelName[2]}** product doens't exists!` });
        const purchaseMessage = new discord_js_1.EmbedBuilder()
            .setTitle(`${channelName[2]} Map has been purchased with success!`)
            .setDescription(`Click in the buttons below to download the map or close the ticket!`)
            .setFields({ name: `<:members:1132350885201195008> Buyer:`, value: `${channelName[1]}` }, { name: `:credit_card: Payment Method:`, value: `<:paypal:1132355710647283852> Paypal` }, { name: `<:tag:1132362541021016135> Map Purchased:`, value: `${channelName[2]}` })
            .setColor(product.color);
        const closeTicketBtn = new discord_js_1.ButtonBuilder()
            .setCustomId(`closeTicket`)
            .setEmoji(`<:icons:1132362259805507774>`)
            .setStyle(discord_js_1.ButtonStyle.Danger)
            .setLabel(`Close Ticket`);
        const downloadBtn = new discord_js_1.ButtonBuilder()
            .setCustomId(`downloadBtn-${channelName[2]}`)
            .setEmoji(`<:expAttachment:1132361932599472149>`)
            .setStyle(discord_js_1.ButtonStyle.Primary)
            .setLabel(`Download Map`);
        const userid = channel.topic;
        Customer.findOne({ customerid: userid }).then((customer) => __awaiter(void 0, void 0, void 0, function* () {
            if (!customer)
                customer = yield Customer.create({ customerid: userid });
            customer.boughts += 1;
            customer.moneyInvested += Number(product.pricedollar);
            var date = new Date();
            var month = date.getMonth(); // returns 0 - 11
            var year = date.getFullYear();
            StoreData.findOne({ year: year, month: month }).then((data) => __awaiter(void 0, void 0, void 0, function* () {
                if (!data)
                    data = yield StoreData.create({ year: year, month: month });
                data.purchases += 1;
                data.totalearned += Number(product.pricedollar);
                data.save();
                if (product.isunique) {
                    customer.channels.cache.get("1135023224250454158").messages.fetch(channelName[2]).then((message) => __awaiter(void 0, void 0, void 0, function* () {
                        yield message.delete();
                    }));
                }
            })).catch((err) => {
                console.log(err);
            });
            yield customer.save();
            yield interaction.reply({
                embeds: [purchaseMessage],
                components: [new discord_js_1.ActionRowBuilder().addComponents(closeTicketBtn, downloadBtn)]
            });
        })).catch((err) => {
            console.log(err);
        });
    })).catch((err) => {
        interaction.channel.send(`Error on find the map: ${err}`);
        console.log(err);
    });
});
