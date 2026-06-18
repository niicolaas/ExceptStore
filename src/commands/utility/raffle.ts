import {
    ActionRowBuilder,
    ApplicationCommandType,
    ButtonBuilder,
    ButtonStyle,
    EmbedBuilder,
    Message
} from "discord.js";
import { Command } from "../../interfaces";
import { activeRaffles } from "../../objects/raffleStore";

const pickWinners = async (raffleId: string, message: Message) => {
    const raffle = activeRaffles.get(raffleId);
    if (!raffle || raffle.ended) return;

    raffle.ended = true;

    const participants = Array.from(raffle.participants);
    const totalEntries = participants.length;
    const shuffled = [...participants].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(raffle.winners, totalEntries));

    const endedButton = new ButtonBuilder()
        .setCustomId("raffle-join")
        .setLabel("Raffle Ended")
        .setEmoji("🔒")
        .setStyle(ButtonStyle.Secondary)
        .setDisabled(true);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(endedButton);

    if (selected.length === 0) {
        const noWinnersEmbed = new EmbedBuilder()
            .setColor("#FF4444")
            .setTitle("🎊  Raffle Ended — No Winners")
            .setDescription(
                "> The raffle has concluded, but **no one entered**.\n" +
                "> Better luck with the next giveaway!"
            )
            .addFields(
                { name: "🏆  Prize", value: `\`${raffle.prize}\``, inline: false },
                { name: "🎟️  Total Entries", value: "**0** participants", inline: true }
            )
            .setFooter({ text: `Hosted by ${raffle.hostUsername}`, iconURL: raffle.hostAvatarURL })
            .setTimestamp();

        await message.edit({ content: null, embeds: [noWinnersEmbed], components: [row] });
    } else {
        const winnerList = selected.map(id => `> <@${id}>`).join("\n");
        const winnerPings = selected.map(id => `<@${id}>`).join(" ");
        const plural = selected.length > 1;

        const winnerEmbed = new EmbedBuilder()
            .setColor("#FFD700")
            .setTitle("🎉  Raffle Results!")
            .setDescription(
                `> ✨ The raffle has concluded!\n` +
                `> Congratulations to our **${plural ? `${selected.length} winners` : "winner"}**!\n` +
                `> Please contact the host to claim your prize. 🏅`
            )
            .addFields(
                { name: "🏆  Prize", value: `\`${raffle.prize}\``, inline: false },
                {
                    name: `🎊  ${plural ? "Winners" : "Winner"}`,
                    value: winnerList,
                    inline: true
                },
                {
                    name: "🎟️  Total Entries",
                    value: `**${totalEntries}** participant${totalEntries !== 1 ? "s" : ""}`,
                    inline: true
                }
            )
            .setThumbnail(message.guild?.iconURL() ?? null)
            .setFooter({ text: `Hosted by ${raffle.hostUsername}`, iconURL: raffle.hostAvatarURL })
            .setTimestamp();

        await message.edit({
            content: `🎉 Congratulations ${winnerPings}! You won **${raffle.prize}**!`,
            embeds: [winnerEmbed],
            components: [row]
        });
    }

    activeRaffles.delete(raffleId);
};

export default {
    data: {
        name: "raffle",
        description: "Start a raffle with one or more winners",
        type: ApplicationCommandType.ChatInput,
        options: [
            {
                name: "prize",
                description: "What is the prize for this raffle?",
                type: 3,
                required: true
            },
            {
                name: "winners",
                description: "Number of winners (1–20)",
                type: 4,
                required: true
            },
            {
                name: "duration",
                description: "Duration in minutes (1–1440)",
                type: 4,
                required: true
            }
        ]
    },
    permission: ["Administrator"],
    run: async (_client, interaction) => {
        const prize        = interaction.options.getString("prize", true) as string;
        const winnersCount = interaction.options.getInteger("winners", true) as number;
        const duration     = interaction.options.getInteger("duration", true) as number;

        if (winnersCount < 1 || winnersCount > 20) {
            return interaction.reply({
                content: "❌ The number of winners must be between **1** and **20**.",
                ephemeral: true
            });
        }

        if (duration < 1 || duration > 1440) {
            return interaction.reply({
                content: "❌ Duration must be between **1** and **1440** minutes.",
                ephemeral: true
            });
        }

        const endsAt = Math.floor((Date.now() + duration * 60 * 1000) / 1000);

        const embed = new EmbedBuilder()
            .setColor("#FFD700")
            .setTitle("🎊  RAFFLE!")
            .setDescription(
                `> A new raffle has been started by ${interaction.user}!\n` +
                `> Click the button below to enter and get a chance to win!`
            )
            .addFields(
                { name: "🏆  Prize",   value: `\`${prize}\``,                                              inline: false },
                { name: "👑  Winners", value: `**${winnersCount}** winner${winnersCount > 1 ? "s" : ""}`,  inline: true  },
                { name: "⏰  Ends",    value: `<t:${endsAt}:R>`,                                           inline: true  },
                { name: "🎟️  Entries", value: "**0** participants",                                        inline: true  }
            )
            .setThumbnail(interaction.guild?.iconURL() ?? null)
            .setFooter({
                text: `Hosted by ${interaction.user.username}`,
                iconURL: interaction.user.displayAvatarURL()
            })
            .setTimestamp(endsAt * 1000);

        const joinButton = new ButtonBuilder()
            .setCustomId("raffle-join")
            .setLabel("Enter Raffle")
            .setEmoji("🎟️")
            .setStyle(ButtonStyle.Success);

        const row = new ActionRowBuilder<ButtonBuilder>().addComponents(joinButton);

        const reply = await interaction.reply({
            embeds: [embed],
            components: [row],
            fetchReply: true
        }) as Message;

        activeRaffles.set(reply.id, {
            prize,
            winners:        winnersCount,
            hostId:         interaction.user.id,
            hostUsername:   interaction.user.username,
            hostAvatarURL:  interaction.user.displayAvatarURL(),
            participants:   new Set(),
            messageId:      reply.id,
            channelId:      interaction.channelId,
            guildId:        interaction.guildId!,
            endsAt,
            ended:          false
        });

        setTimeout(() => pickWinners(reply.id, reply), duration * 60 * 1000);
    }
} as Command;
