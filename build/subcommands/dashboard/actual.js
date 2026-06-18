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
exports.default = (interaction) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const date = new Date();
    const month = date.getMonth();
    const year = date.getFullYear();
    // Previous month handling (Dec of last year if January)
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    try {
        // Fetch current and previous month in parallel
        let [data, prevData] = yield Promise.all([
            StoreData.findOne({ year, month }),
            StoreData.findOne({ year: prevYear, month: prevMonth })
        ]);
        if (!data)
            data = yield StoreData.create({ year, month });
        // ── Growth calculations ──────────────────────────────────────
        const prevEarned = (_a = prevData === null || prevData === void 0 ? void 0 : prevData.totalearned) !== null && _a !== void 0 ? _a : 0;
        const prevPurchases = (_b = prevData === null || prevData === void 0 ? void 0 : prevData.purchases) !== null && _b !== void 0 ? _b : 0;
        const earnedGrowth = prevEarned > 0 ? ((data.totalearned - prevEarned) / prevEarned * 100) : null;
        const purchasesGrowth = prevPurchases > 0 ? ((data.purchases - prevPurchases) / prevPurchases * 100) : null;
        const formatGrowth = (val) => {
            if (val === null)
                return `📊 No data from last month`;
            if (val > 0)
                return `📈 +${val.toFixed(1)}% vs ${MONTHS_SHORT[prevMonth]}`;
            if (val < 0)
                return `📉 ${val.toFixed(1)}% vs ${MONTHS_SHORT[prevMonth]}`;
            return `➡️ No change vs ${MONTHS_SHORT[prevMonth]}`;
        };
        // ── Average ticket ───────────────────────────────────────────
        const avgTicket = data.purchases > 0
            ? (data.totalearned / data.purchases).toFixed(2)
            : '0.00';
        // ── Days elapsed & daily average ────────────────────────────
        const today = date.getDate();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const dailyAvg = today > 0 ? (data.totalearned / today).toFixed(2) : '0.00';
        const projected = (parseFloat(dailyAvg) * daysInMonth).toFixed(2);
        // ── Progress bar (purchases vs projection) ───────────────────
        const progressPct = Math.min(Math.round((today / daysInMonth) * 100), 100);
        const filled = Math.round(progressPct / 10);
        const progressBar = `${'█'.repeat(filled)}${'░'.repeat(10 - filled)} ${progressPct}%`;
        // ── Build embed ──────────────────────────────────────────────
        const dashboardPanel = new discord_js_1.EmbedBuilder()
            .setTitle(`👑 King Builds — Store Dashboard`)
            .setDescription(`**${MONTHS[month]} ${year}** — Here's a full overview of this month's store performance.\n` +
            `> 🗓️ Day **${today}** of **${daysInMonth}** • Month progress: \`${progressBar}\``)
            .setColor(`#FFD700`)
            .setThumbnail(interaction.guild.iconURL())
            .setTimestamp()
            .setFooter({ text: `King Builds Dashboard • Updated`, iconURL: interaction.guild.iconURL() })
            .setFields(
        // ── Revenue ─────────────────────────────────────────
        {
            name: `<:Dinheiro:1132363035290374154> Total Earned`,
            value: `**$${data.totalearned.toFixed(2)}**\n${formatGrowth(earnedGrowth)}`,
            inline: true
        }, {
            name: `<:Sugesto:1132363314849120376> Total Purchases`,
            value: `**${data.purchases}**\n${formatGrowth(purchasesGrowth)}`,
            inline: true
        }, {
            name: `🎯 Avg. Ticket`,
            value: `**$${avgTicket}**\nper purchase`,
            inline: true
        }, 
        // ── Spacer ───────────────────────────────────────────
        { name: `\u200B`, value: `\u200B` }, 
        // ── Projections ──────────────────────────────────────
        {
            name: `📅 Daily Average`,
            value: `**$${dailyAvg}**/day\nbased on ${today} day(s)`,
            inline: true
        }, {
            name: `🔮 Month Projection`,
            value: `**$${projected}**\nif trend holds`,
            inline: true
        }, {
            name: `📆 Last Month`,
            value: prevData
                ? `**$${prevData.totalearned.toFixed(2)}** • ${prevData.purchases} sales`
                : `No data for ${MONTHS_SHORT[prevMonth]}`,
            inline: true
        });
        yield interaction.reply({ embeds: [dashboardPanel], ephemeral: true });
    }
    catch (err) {
        console.error('[Dashboard] Error fetching store data:', err);
        yield interaction.reply({ content: '❌ Failed to load dashboard data.', ephemeral: true });
    }
});
