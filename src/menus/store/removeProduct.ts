import { Menu } from "../../interfaces";
import mongoose from "mongoose";
import '../../models/Product';
import { EmbedBuilder } from "discord.js";
const Product = mongoose.model("productkingbuilds");

export default {
    data: {
        id: "delProductMenu"
    },
    run: async (_client, interaction, _args) => {
        const productName = interaction.values.toString();

        Product.deleteOne({name: productName}).then(async (product) => {

            if(!product)
                return await interaction.reply({ content: `<:icons:1132362259805507774> ${productName} Product doest exist!`, ephemeral: true })

            const confirmMessage = new EmbedBuilder()
                .setTitle(`<:expContextMenuDeleteMessage:1132362032084156459> ${productName} Product removed!`)
                .setDescription(`Product Removed with success!`)
                .setColor('Red');

            await interaction.reply({
                embeds: [confirmMessage],
                ephemeral: true
            })

        }).catch((err) => {
            interaction.channel.send(err);
            console.error(err);
        })

    }
} as Menu