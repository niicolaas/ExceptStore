import { ApplicationCommandType } from "discord.js";
import { Command } from "../../interfaces";
import Month from "../../subcommands/dashboard/month";

export default {
    data: {
        name: 'dashinfos',
        description: 'See specify store infos',
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: "month",
                type: 3,
                description: 'Select a month to see the infos',
                required: true,
                choices: [
                    {
                        name: 'January',
                        value: '0'
                    },
                    {
                        name: 'February',
                        value: '1'
                    },
                    {
                        name: 'March',
                        value: '2'
                    },
                    {
                        name: 'April',
                        value: '3'
                    },
                    {
                        name: 'May',
                        value: '4'
                    },
                    {
                        name: 'June',
                        value: '5'
                    },
                    {
                        name: 'July',
                        value: '6'
                    },
                    {
                        name: 'August',
                        value: '7'
                    },
                    {
                        name: 'September',
                        value: '8'
                    },
                    {
                        name: 'October',
                        value: '9'
                    },
                    {
                        name: 'November',
                        value: '10'
                    },
                    {
                        name: 'December',
                        value: '11'
                    },
                ],
            },
        ],
    },
    permission: ['Administrator'],
    run: async (_client, interaction) => {

        const month = interaction.options.getString('month');

        Month(interaction, parseInt(month));

    }
} as Command