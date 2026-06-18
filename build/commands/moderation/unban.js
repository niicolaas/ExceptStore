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
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: {
        name: "unban",
        description: "Unban command",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Remova o banimento deste usuário',
                type: 6,
                required: true
            }
        ]
    },
    permission: ['Administrator'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const user = interaction.options.getUser('user');
        return yield interaction.guild.members.unban(user.id).then(() => {
            const unbanConfirmationMsg = new discord_js_1.EmbedBuilder()
                .setColor('#FF0000')
                .setTitle(`Punição `)
                .setDescription(`${interaction.user} Você desbaniu o usuário do id ${user.id} com sucesso`)
                .setTimestamp()
                .setFooter({ text: 'Informações de unban de ' + interaction.user.username, iconURL: interaction.user.displayURL });
            interaction.update({ embeds: [unbanConfirmationMsg], components: [] });
        }).catch((err) => {
            if (err.toString().includes("Unknown Ban")) {
                interaction.reply("<:icons:1132362259805507774> Este usuário não está banido!");
                return;
            }
            interaction.reply(`<:icons:1132362259805507774> **${user.id}**, não é um id válido!`);
        });
    })
};
