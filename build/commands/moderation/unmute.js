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
        name: "unmute",
        description: "Desmutar um membro",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Remover o mute de um usuário',
                type: 6,
                required: true
            },
        ],
    },
    permission: ['ManageMessages'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const user = interaction.options.getUser('user');
        const member = interaction.guild.members.fetch(user.id);
        const errEmbed = new discord_js_1.EmbedBuilder()
            .setDescription(`Alguma coisa deu errado, tente novamente depois.`)
            .setColor(0xc72c3b);
        const successEmbed = new discord_js_1.EmbedBuilder()
            .setTitle("**:white_check_mark: Desmutou com sucesso!**")
            .setDescription(`Usuário desmutado ${user}`);
        if (!interaction.guild.members.me.permissions.has(discord_js_1.PermissionFlagsBits.ModerateMembers))
            return interaction.reply({ embeds: [errEmbed], ephemeral: true });
        try {
            yield member.timeout(null);
            interaction.reply({ embeds: [successEmbed], ephemeral: true });
        }
        catch (err) {
            console.log(err);
        }
    })
};
