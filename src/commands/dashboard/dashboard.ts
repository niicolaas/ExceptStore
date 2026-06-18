import { ApplicationCommandType } from "discord.js";
import { Command } from "../../interfaces";
import actual from "../../subcommands/dashboard/actual";

export default {

    data: {
        name: "dashboard",
        description: "See the store money informations",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: "actual",
                type: 1,
                description: 'See the infos of this month',
                options: []
            }
        ]
    },
    permission: ['Administrator'],
    run: async (_client, interaction) => {

        switch (interaction.options.getSubcommand()) {
            case 'actual':
                actual(interaction);
                return;
        }

    }

} as Command