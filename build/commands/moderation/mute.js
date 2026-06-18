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
const ms_1 = __importDefault(require("ms"));
exports.default = {
    data: {
        name: "mute",
        description: "Mute um membro infrator",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'user',
                description: 'Aplique um banimento neste usuário',
                type: 6,
                required: true
            },
            {
                name: 'tempo',
                description: 'Tempo de mute do usuário',
                type: 4,
                required: true
            },
            {
                name: 'motivo',
                description: 'Coloque um motivo para punir este usuário',
                type: 3
            }
        ],
    },
    permission: ['ManageMessages'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const user = interaction.options.getUser('user');
        const member = interaction.guild.members.fetch(user.id);
        const time = interaction.options.getInteger('tempo');
        const convertedTime = (0, ms_1.default)(time);
        var reason = interaction.options.getString('motivo') || "Sem motivo aparente";
        if (typeof reason === undefined || reason == null)
            reason = "Sem motivo aparente";
        const errEmbed = new discord_js_1.EmbedBuilder()
            .setDescription(`Alguma coisa deu errado, tente novamente depois.`)
            .setColor(0xc72c3b);
        const successEmbed = new discord_js_1.EmbedBuilder()
            .setTitle("**:white_check_mark: Mutado com sucesso!**")
            .setDescription(`Usuário mutado ${user}`)
            .addFields({ name: "Motivo", value: `${reason}`, inline: true }, { name: "Duração", value: `${time}`, inline: true });
        if (!interaction.guild.members.me.permissions.has(discord_js_1.PermissionFlagsBits.ModerateMembers))
            return interaction.reply({ embeds: [errEmbed], ephemeral: true });
        if (!convertedTime)
            return interaction.reply({ embeds: [errEmbed], ephemeral: true });
        try {
            yield member.timeout(convertedTime, reason);
            interaction.reply({ embeds: [successEmbed], ephemeral: true });
        }
        catch (err) {
            console.log(err);
        }
    })
};
