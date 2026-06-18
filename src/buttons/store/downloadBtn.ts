import { Button } from "../../interfaces";
import mongoose from "mongoose";
import '../../models/Product';
import { EmbedBuilder } from "discord.js";
const Product = mongoose.model("productkingbuilds");

export default {
    data: {
        id: 'downloadBtn'
    },
    run: async(_client, interaction, args) => {

        Product.findOne({ name: args[0] }).then(async (product) => {

            const downloadMessage = new EmbedBuilder()
                .setTitle(`<:expAttachment:1132361932599472149> ${args[0]} Map download`)
                .setDescription(`Don't send this to anyone or you get a ban in our store!`)
                .setColor(product.color);
            
            await interaction.reply({ content: `||${product.download}||`, embeds: [downloadMessage], ephemeral: true })

        }).catch((err) => {
            console.log(err);
        })

    }
} as Button