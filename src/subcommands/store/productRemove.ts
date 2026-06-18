import mongoose from "mongoose";
import '../../models/Product';
import { StringSelectMenuBuilder, ActionRowBuilder } from "discord.js";
const Product = mongoose.model("productkingbuilds");

export default async (interaction: any) => {

    const menu = new StringSelectMenuBuilder()
        .setCustomId('delProductMenu')
        .setPlaceholder('Select map to remove');

    Product.find().then(async (product) => {

        if (product.length === 0) {
            menu.setCustomId('noproduct')
            menu.setPlaceholder('None product defined')
            menu.setOptions(
                {
                    label: `None product defined`,
                    description: 'No products',
                    value: 'no_product'
                }
            )
        }

        for (var i = 0; i < product.length; i++) {
            menu.addOptions(
                {
                    label: `${product[i].name}`,
                    description: `Click to select`,
                    value: `${product[i].name}`,
                    emoji: `<:expContextMenuDeleteMessage:1132362032084156459>`
                }
            )
        }

        await interaction.reply({
            ephemeral: true,
            content: `<a:config:1132350551770804254> ${interaction.user} Select map to remove`,
            components: [new ActionRowBuilder().addComponents(menu)]
        })

    }).catch((err) => {
        console.log(err);
    })

}