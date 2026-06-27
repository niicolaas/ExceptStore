import { ApplicationCommandOptionType, ApplicationCommandType, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";

export default {
    data: {
        name: "update",
        description: "Send a update message",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: "title",
                description: "Type the update message title here",
                type: ApplicationCommandOptionType.String,
                required: true
            },
            {
                name: "message",
                description: "Type the main update message/description here",
                type: ApplicationCommandOptionType.String,
                required: true
            },
            {
                name: "field1_name",
                description: "First field title",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field1_value",
                description: "First field content",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field2_name",
                description: "Second field title",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field2_value",
                description: "Second field content",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field3_name",
                description: "Third field title",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "field3_value",
                description: "Third field content",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "image",
                description: "Image URL to display in the embed",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "thumbnail",
                description: "Thumbnail URL (default: Except Store logo)",
                type: ApplicationCommandOptionType.String,
                required: false
            }
        ]
    },
    run: async (_client, interaction) => {

        const user = interaction.user;

        const updateTitleMessage = interaction.options.getString("title");

        const updateMessage = interaction.options.getString("message");

        const field1Name  = interaction.options.getString("field1_name");
        const field1Value = interaction.options.getString("field1_value");
        const field2Name  = interaction.options.getString("field2_name");
        const field2Value = interaction.options.getString("field2_value");
        const field3Name  = interaction.options.getString("field3_name");
        const field3Value = interaction.options.getString("field3_value");

        const image     = interaction.options.getString("image");
        const thumbnail = interaction.options.getString("thumbnail") ?? 'https://i.imgur.com/cM7hePm.png';

        const updateEmbed = new EmbedBuilder()
            .setColor('#8B5CF6')
            .setTitle(`${updateTitleMessage}`)
            .setDescription(updateMessage)
            .setThumbnail(thumbnail)
            .setTimestamp()
            .setFooter({ 
                text: `Published by ${user.username} • Except Store`, 
                iconURL: user.displayAvatarURL()
            });

        // Fields — only added if both name and value are provided
        if (field1Name && field1Value) updateEmbed.addFields({ name: field1Name, value: field1Value });
        if (field2Name && field2Value) updateEmbed.addFields({ name: field2Name, value: field2Value });
        if (field3Name && field3Value) updateEmbed.addFields({ name: field3Name, value: field3Value });

        // Image at the bottom of the embed
        if (image) updateEmbed.setImage(image);

        await interaction.reply({ embeds: [updateEmbed] });
    }
} as Command