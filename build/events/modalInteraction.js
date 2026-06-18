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
exports.default = (client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
    if (!interaction.isModalSubmit())
        return;
    var modal = client.modals.get(interaction.customId);
    try {
        if (!modal)
            return;
        yield modal.run(client, interaction);
    }
    catch (e) {
        if (interaction.replied)
            interaction.followUp("Some error occured while running this command!");
        else
            interaction.reply("Some error occured while running this command!");
    }
});
