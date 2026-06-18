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
        id: "kick"
    },
    run: (_client, interaction, args) => __awaiter(void 0, void 0, void 0, function* () {
        return yield interaction.guild.members.kick(args[1]).then(() => {
            const kickConfirmationMsg = new discord_js_1.EmbedBuilder()
                .setColor('#FF0000')
                .setTitle(`Punição `)
                .setDescription(`O Usuário ${args[0]} foi **expulso** com sucesso!`)
                .addFields({ name: " Usuário: ", value: `${args[0]}` }, { name: " Id do usuário: ", value: `${args[1]}` }, { name: " Motivo: ", value: `${args[2]}` })
                .setImage(`https://media.tenor.com/TbfChfHKkOUAAAAC/ban-button.gif`)
                .setTimestamp()
                .setFooter({ text: 'Informações de expulsão de ' + interaction.user.username, iconURL: interaction.user.displayURL });
            interaction.update({ embeds: [kickConfirmationMsg], components: [] });
        }).catch((err) => {
            interaction.channel.send("[ERROR] Error ocurred while trying kick the user. " + err);
        });
    })
};
