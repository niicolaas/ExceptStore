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
        name: "update",
        description: "Send a update message",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: "message",
                description: "Type the main update message/description here",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: true
            },
            {
                name: "field1_name",
                description: "First field title",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field1_value",
                description: "First field content",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field2_name",
                description: "Second field title",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field2_value",
                description: "Second field content",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field3_name",
                description: "Third field title",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field3_value",
                description: "Third field content",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "image",
                description: "Image URL to display in the embed",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "thumbnail",
                description: "Thumbnail URL (default: King Builds logo)",
                type: discord_js_1.ApplicationCommandOptionType.String,
                required: false
            }
        ]
    },
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        const user = interaction.user;
        const updateMessage = interaction.options.getString("message");
        const field1Name = interaction.options.getString("field1_name");
        const field1Value = interaction.options.getString("field1_value");
        const field2Name = interaction.options.getString("field2_name");
        const field2Value = interaction.options.getString("field2_value");
        const field3Name = interaction.options.getString("field3_name");
        const field3Value = interaction.options.getString("field3_value");
        const image = interaction.options.getString("image");
        const thumbnail = (_a = interaction.options.getString("thumbnail")) !== null && _a !== void 0 ? _a : 'https://i.imgur.com/cuT0fsb.png';
        const updateEmbed = new discord_js_1.EmbedBuilder()
            .setColor('#FFD700')
            .setTitle('👑 KING BUILDS | NEW UPDATE AVAILABLE')
            .setDescription(updateMessage)
            .setThumbnail(thumbnail)
            .setTimestamp()
            .setFooter({
            text: `Published by ${user.username} • King Builds`,
            iconURL: user.displayAvatarURL()
        });
        // Fields — only added if both name and value are provided
        if (field1Name && field1Value)
            updateEmbed.addFields({ name: field1Name, value: field1Value });
        if (field2Name && field2Value)
            updateEmbed.addFields({ name: field2Name, value: field2Value });
        if (field3Name && field3Value)
            updateEmbed.addFields({ name: field3Name, value: field3Value });
        // Image at the bottom of the embed
        if (image)
            updateEmbed.setImage(image);
        yield interaction.reply({ embeds: [updateEmbed] });
    })
};
