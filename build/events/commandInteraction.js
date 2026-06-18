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
const config_json_1 = __importDefault(require("../config.json"));
exports.default = (client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f, _g;
    if (interaction.isCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command)
            return;
        try {
            const cooldown = client.cooldown;
            const logs = new discord_js_1.EmbedBuilder()
                .setColor('#FF0000')
                .setTitle(`[LOGS] LOGS GENERATION`)
                .setDescription(`${interaction.user} Utilizou o comando **${command.data.name}**`)
                .setTimestamp()
                .setFooter({ text: 'Id do usuário ' + interaction.user.id, iconURL: interaction.user.defaultAvatarURL });
            if (command.data.cooldown) {
                if (command.data.cooldown === undefined)
                    return;
                // Verify if user is on cooldown Collection, if he is in, he receive a cooldown message
                if (cooldown.has(`slash-${interaction.commandName}${interaction.user.id}`))
                    return interaction.reply({ content: "Você precisa esperar <duration>!".replace('<duration>', (0, ms_1.default)(cooldown.get(`slash-${interaction.commandName}${interaction.user.id}`) - Date.now(), { long: true })) });
                // Verify if user has been permissions to execute this command
                if (command.permission) {
                    if (!((_a = interaction.memberPermissions) === null || _a === void 0 ? void 0 : _a.has(discord_js_1.PermissionsBitField.resolve(command.permission || [])))) {
                        const userPerms = new discord_js_1.EmbedBuilder()
                            .setDescription(`:x: ${interaction.user}, Você não tem a permissão \`${command.permission}\`!`)
                            .setColor('Red');
                        return interaction.reply({ embeds: [userPerms] });
                    }
                }
                // Verify if the bot has the administrator permission
                if (!((_d = (_b = interaction.guild) === null || _b === void 0 ? void 0 : _b.members.cache.get((_c = client.user) === null || _c === void 0 ? void 0 : _c.id)) === null || _d === void 0 ? void 0 : _d.permissions.has(discord_js_1.PermissionsBitField.resolve(discord_js_1.PermissionFlagsBits.Administrator)))) {
                    const botPerms = new discord_js_1.EmbedBuilder()
                        .setDescription(`:x: ${interaction.user}, Eu não tenho a permissão de Administrador!`)
                        .setColor('Red');
                    return interaction.reply({ embeds: [botPerms] });
                }
                if (config_json_1.default.logs.activated) {
                    const channel = yield client.channels.fetch(config_json_1.default.logs.log_channel_id);
                    if (channel instanceof discord_js_1.TextChannel || channel instanceof discord_js_1.NewsChannel) {
                        yield channel.send({ embeds: [logs] });
                    }
                    else {
                        console.error(`O canal ${config_json_1.default.logs.log_channel_id} não é um canal de textou ou de noticias.`);
                    }
                }
                cooldown.set(`slash-${interaction.commandName}${interaction.user.id}`, Date.now() + command.data.cooldown);
                setTimeout(() => {
                    cooldown.delete(`slash-${interaction.commandName}${interaction.user.id}`);
                }, command.data.cooldown);
                command.run(client, interaction);
            }
            else {
                // Verify if the bot has the administrator permission
                if (!((_g = (_e = interaction.guild) === null || _e === void 0 ? void 0 : _e.members.cache.get((_f = client.user) === null || _f === void 0 ? void 0 : _f.id)) === null || _g === void 0 ? void 0 : _g.permissions.has(discord_js_1.PermissionsBitField.resolve(discord_js_1.PermissionFlagsBits.Administrator)))) {
                    const botPerms = new discord_js_1.EmbedBuilder()
                        .setDescription(`:x: ${interaction.user}, Eu não tenho a permissão de Administrador!`)
                        .setColor('Red');
                    return interaction.reply({ embeds: [botPerms] });
                }
                command.run(client, interaction);
            }
        }
        catch (e) {
            if (interaction.replied)
                interaction.followUp("Some error occured while running this command!");
            else
                interaction.reply("Some error occured while running this command!");
        }
    }
});
