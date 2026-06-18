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
        name: "clear",
        description: "Clear command",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: 'quantidade',
                description: 'Quantidade de mensagens que deseja remover',
                type: 4,
                required: true
            }
        ]
    },
    permission: ['ManageMessages'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const qt = interaction.options.getInteger('quantidade');
        const user = interaction.user;
        if (qt < 1) {
            return yield interaction.reply(`:x: ${user} A quantidade tem de ser maior que 0!`);
        }
        else if (qt > 100) {
            return yield interaction.reply(`:x: ${user} Você não poder pagar mais de 100 mensagens!`);
        }
        yield interaction.channel.bulkDelete(qt, true).then(() => __awaiter(void 0, void 0, void 0, function* () {
            const msg = yield interaction.reply({ content: ":fire: Limpei: " + qt + " mensagens", fetchReply: true });
            if (msg)
                setTimeout(() => {
                    msg.delete();
                }, 5000);
        }));
    })
};
