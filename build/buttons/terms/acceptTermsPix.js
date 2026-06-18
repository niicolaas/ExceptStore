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
const dotenv_1 = require("dotenv");
const pixPaymentCreate_1 = __importDefault(require("../../listeners/pixPaymentCreate"));
(0, dotenv_1.config)();
exports.default = {
    data: {
        id: "acceptTermsPix",
    },
    run: (client, interaction, args) => __awaiter(void 0, void 0, void 0, function* () {
        const price = Number(args[0]);
        const buyEmbedMessage = new discord_js_1.EmbedBuilder()
            .setTitle("Ticket de compra por Pix")
            .setDescription("Este é o seu ticket, você selecionou o método de pagamento por **Pix**, só aceitar os termos e efetuar o pagamento e esperar ele ser aprovado!")
            .setFields({
            name: `<:pix:1173790150506070126> E-Mail: `,
            value: `${process.env.MP_EMAIL}`,
        })
            .setColor("#00FFFF")
            .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true, size: 1024 }))
            .setTimestamp();
        const closeTicket = new discord_js_1.ButtonBuilder()
            .setCustomId("closeTicket")
            .setLabel("Fechar Ticket")
            .setEmoji("<:Desligado:1123390698528452689>")
            .setStyle(discord_js_1.ButtonStyle.Danger);
        yield interaction.channel.send({
            content: `<:Parceria:1132363167914283090> O usuário ${interaction.user} aceitou os termos de serviço com sucesso!`,
        });
        yield interaction.update({
            embeds: [buyEmbedMessage],
            components: [new discord_js_1.ActionRowBuilder().setComponents(closeTicket)],
        });
        yield (0, pixPaymentCreate_1.default)(client, interaction, price, args[1]);
    }),
};
