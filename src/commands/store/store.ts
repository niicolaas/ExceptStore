import { ApplicationCommandType } from "discord.js";
import { Command } from "../../interfaces";
import productRemove from "../../subcommands/store/productRemove";
import productAdd from "../../subcommands/store/productAdd";
import productDelivery from "../../subcommands/store/productDelivery";

export default {
    data: {
        name: "store",
        description: "Store system",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: "create",
                type: 1,
                description: "Create a store Map Product",
                options: [
                    {
                        name: 'name',
                        description: 'Map name',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'description',
                        description: 'Map description',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'builder',
                        description: 'Builder that maked this map',
                        type: 6,
                        required: true
                    },
                    {
                        name: 'isunique',
                        description: 'If the map for one-time purchase',
                        type: 5,
                        required: true,
                    },
                    {
                        name: 'pricereal',
                        description: 'Price in Real, example: 10',
                        type: 10,
                        required: true
                    },
                    {
                        name: 'pricedolar',
                        description: 'Price in Dolar, example: 10',
                        type: 10,
                        required: true
                    },
                    {
                        name: 'dimensions',
                        description: 'Example: 300x300',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'download',
                        description: 'Download link',
                        type: 3,
                        required: true
                    },
                    {
                        name: 'image',
                        description: 'Map image',
                        type: 11,
                        required: true
                    },
                    {
                        name: 'color',
                        description: 'Hexcode color for message',
                        type: 3
                    }
                ]
            },
            {
                name: "remove",
                type: 1,
                description: "Remove a store Product"
            },
            {
                name: "deliver",
                type: 1,
                description: "Delivery to user the map what it bought",
                options: [
                    {
                        name: "amount",
                        description: "Amount actually paid in USD (defaults to product price if omitted)",
                        type: 10,
                        required: false
                    }
                ]
            }
        ]
    },
    permission: ['Administrator'],
    run: async (_client, interaction) => {

        switch (interaction.options.getSubcommand()) {
            case 'create':

                const name = interaction.options.getString('name').toLowerCase();
                const description = interaction.options.getString('description');
                const builder = interaction.options.getUser('builder');
                const isunique = interaction.options.getBoolean('isunique');
                const pricereal = interaction.options.getNumber('pricereal');
                const pricedolar = interaction.options.getNumber('pricedolar');
                const dimensions = interaction.options.getString('dimensions');
                const download = interaction.options.getString('download');
                const mapimage = interaction.options.getAttachment('image');
                const color = interaction.options.getString('color') || null;

                await productAdd(interaction, name, description, builder, isunique, pricereal, pricedolar, dimensions, download, mapimage, color);
                return;
            case 'remove':
                await productRemove(interaction);
                return;
            case 'deliver':
                await productDelivery(interaction);
                return;
        }

    }
} as Command