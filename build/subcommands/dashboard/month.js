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
require("../../models/StoreData");
const discord_js_1 = require("discord.js");
const StoreData = mongoose_1.default.model("storedatakingbuilds");
exports.default = (interaction, month) => __awaiter(void 0, void 0, void 0, function* () {
    var months = ["jan", "feb", "mar", "apr", "may", "jun", "july", "aug", "sep", "oct", "nov", "dec"];
    var date = new Date();
    var year = date.getFullYear();
    const dashboardPanel = new discord_js_1.EmbedBuilder()
        .setTitle(`<a:diamante:1131013487678718022> King Build's Panel`)
        .setDescription(`This is the Store informations, see your purchases and money earned in this month!`)
        .setColor(`#00FFFF`)
        .setThumbnail(interaction.guild.iconURL())
        .setImage('https://bs-uploads.toptal.io/blackfish-uploads/components/seo/content/og_image_file/og_image/1308401/0823-DashboardDesign-Dan-Social-e319a5a8a7ceb75b9e5010740700d409.png')
        .setTimestamp();
    StoreData.findOne({ year: year, month: month }).then((data) => __awaiter(void 0, void 0, void 0, function* () {
        if (!data)
            data = yield StoreData.create({ year: year, month: month });
        dashboardPanel.setFields({ name: `<:Dinheiro:1132363035290374154> Money Earned: `, value: `$${data.totalearned}`, inline: true }, { name: `<:Sugesto:1132363314849120376> Purchases: `, value: `${data.purchases}`, inline: true }, { name: ` `, value: ` ` }, { name: `<:datalimite:1124068221750878239> Data: `, value: `${months[month]}/${year}` });
        yield interaction.reply({ embeds: [dashboardPanel] });
    })).catch((err) => {
        console.log(err);
    });
});
