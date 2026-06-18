import { ApplicationCommandType } from "discord.js";
import { Command } from "../../interfaces";
import yourProfile from "../../subcommands/profile/yourProfile";
import otherProfile from "../../subcommands/profile/otherProfile";

export default {
    data: {
        name: "profile",
        description: "See client profiles",
        type: ApplicationCommandType.ChatInput,
        cooldown: 5000,
        options: [
            {
                name: "your",
                type: 1,
                description: 'See your profile',
                options: [],
            },
            {
                name: "other",
                type: 1,
                description: 'See other profile',
                options: [
                    {
                        name: 'user',
                        description: 'User that you want to see profile',
                        type: 6,
                        required: true
                    },
                ],
            },
        ]
    },
    run: async (_client, interaction) => {

        switch (interaction.options.getSubcommand()) {
            case 'your':
                await yourProfile(interaction);
                return;
            case 'other':
                const user = interaction.options.getUser('user');
                await otherProfile(interaction, user)
                return;
        }

    }
} as Command