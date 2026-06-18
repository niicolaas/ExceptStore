"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    data: {
        id: "test"
    },
    run: (client, interaction, args) => {
        console.log(args[0]);
        interaction.reply(`Testado com sucesso! ${client.user.username}`);
    }
};
