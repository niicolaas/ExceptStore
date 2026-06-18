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
        name: "kick",
        description: "Kick command",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Aplique uma expulsão neste usuário',
                type: 6,
                required: true
            },
            {
                name: 'motivo',
                description: 'Coloque um motivo para punir este usuário',
                type: 3
            }
        ]
    },
    permission: ['Administrator'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const user = interaction.options.getUser('user');
        var reason = interaction.options.getString('motivo') || "Sem motivo aparente";
        if (typeof reason === undefined || reason == null)
            reason = "Sem motivo aparente";
        const kickMessage = new discord_js_1.EmbedBuilder()
            .setColor('#FF0000')
            .setTitle(`:tools: Punição `)
            .setDescription(`${interaction.user} Você deseja efetuar esta expulsão?`)
            .addFields({ name: ":fish: Usuário: ", value: `${user}` }, { name: ":clipboard: Motivo: ", value: `${reason}` })
            .setTimestamp()
            .setFooter({ text: 'Informações de expulsão de ' + interaction.user.username, iconURL: interaction.user.displayURL });
        const button = new discord_js_1.ButtonBuilder()
            .setLabel('Expulsar')
            .setStyle(discord_js_1.ButtonStyle.Success)
            .setCustomId(`kick-${user.username}-${user.id}-${reason}`)
            .setEmoji('<:862857801038692353:1124067660846616656>');
        yield interaction.reply({ embeds: [kickMessage], components: [new discord_js_1.ActionRowBuilder().addComponents(button)] });
    })
};
