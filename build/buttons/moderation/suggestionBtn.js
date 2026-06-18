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
        id: "suggestionBtn",
    },
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        const modal = new discord_js_1.ModalBuilder()
            .setCustomId("suggestionModal")
            .setTitle("Send your suggestion");
        // Create the text input components
        const suggestionInput = new discord_js_1.TextInputBuilder()
            .setCustomId("suggestionInput")
            // The label is the prompt the user sees for this input
            .setLabel("What your suggestion?")
            // Short means only a single line of text
            .setStyle(discord_js_1.TextInputStyle.Paragraph);
        // An action row only holds one text input,
        // so you need one action row per text input.
        const firstActionRow = new discord_js_1.ActionRowBuilder().addComponents(suggestionInput);
        // Add inputs to the modal
        modal.addComponents(firstActionRow);
        // Show the modal to the user
        yield interaction.showModal(modal);
    }),
};
