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
const cupomHandler_1 = __importDefault(require("../../handlers/cupomHandler"));
exports.default = {
    data: {
        name: "deletarcupom",
        aliases: ["deletecoupon"],
        description: "Delete active coupon",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: "cupom",
                description: "Coloque o nome do cupom",
                type: 3,
                required: true,
            },
        ],
    },
    permission: ["Administrator"],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const cupomName = interaction.options.getString("cupom");
        const cupomService = new cupomHandler_1.default();
        const coupon = yield cupomService.getCupom(cupomName);
        if (!coupon)
            return yield interaction.reply({
                content: `<:icons:1132362259805507774> Este cupom não existe!`,
            });
        yield interaction.reply(`<:862857801038692353:1124067660846616656> O cupom **${coupon.cupom}** de **${coupon.discount}** foi deletado com sucesso!`);
        yield cupomService.deleteCupom(cupomName);
    }),
};
