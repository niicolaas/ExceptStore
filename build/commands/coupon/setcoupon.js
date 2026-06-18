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
        name: "definircupom",
        aliases: ["setcoupon"],
        description: "Set the coupon",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        cooldown: 3000,
        options: [
            {
                name: "cupom",
                description: "Coloque o nome do cupom",
                type: 3,
                required: true,
            },
            {
                name: "desconto",
                description: "Desconto do cupom(apenas números)",
                type: 10,
                required: true,
            },
            {
                name: "tempo",
                description: "Duração do cupom",
                type: 3,
                required: true,
            },
        ],
    },
    permission: ["Administrator"],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const cupomName = interaction.options.getString("cupom");
        const discount = interaction.options.getNumber("desconto");
        const duration = interaction.options.getString("tempo");
        try {
            const cupomService = new cupomHandler_1.default();
            const cupomVerify = yield cupomService.getCupom(cupomName);
            if (cupomVerify)
                return interaction.reply({
                    content: `<:error:1132362855233101934> Já existe um cupom com este nome!`,
                });
            var timeout;
            if (duration.toString().toLowerCase().includes("d")) {
                timeout =
                    86400000 *
                        parseInt(duration.toString().toLowerCase().replace("d", ""));
            }
            else if (duration.toString().toLowerCase().includes("w")) {
                timeout =
                    604800000 *
                        parseInt(duration.toString().toLowerCase().replace("w", ""));
            }
            else if (duration.toString().toLowerCase().includes("m")) {
                timeout =
                    2592000000 *
                        parseInt(duration.toString().toLowerCase().replace("m", ""));
            }
            else {
                return interaction.reply({
                    content: `<:icons:1132362259805507774> ${interaction.user} Tempo inválido! Use o formato: 1d(1 dia), 1d(1 semana), 1d(1 mês)`,
                    ephemeral: true,
                });
            }
            yield cupomService.createCupom(cupomName, discount, Date.now(), timeout);
            yield interaction.reply({
                content: `<:discount:1124068160316899458> O cupom **${cupomName}** de **${discount}**% foi criado com sucesso!`,
                ephemeral: true,
            });
        }
        catch (error) {
            console.log(error);
        }
    }),
};
