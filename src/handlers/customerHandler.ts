import mongoose from "mongoose";
import "../models/Customer";
import { IClient } from "../objects/ICustomer";
import { Client, EmbedBuilder, TextChannel } from "discord.js";
import { computeRank, getRankTierByName, RankTier } from "../utils/rankUtils";
import jConfig from "../config/jConfig";

const ClientData = mongoose.model("customerkingbuilds");

export default class clientHandler {
    async createCustomer(customerid: string): Promise<IClient> {
        return await ClientData.create({ customerid: customerid }).catch(console.log);
    }

    async getCustomerById(customerid: string): Promise<IClient> {
        try {
            const client = await ClientData.findOne({ customerid: customerid });
            return client;
        } catch (error) {
            console.log(error);
            const newClient = await this.createCustomer(customerid);
            return newClient;
        }
    }

    async getCustomersByBoughts(boughts: number): Promise<IClient[] | null> {
        try {
            const clients = await ClientData.find({ boughts: boughts });
            return clients;
        } catch (error) {
            console.log(error);
            return null;
        }
    }

    async getCustomersByRank(rank: string): Promise<IClient[] | null> {
        try {
            const clients = await ClientData.find({ rank: rank });
            return clients;
        } catch (error) {
            console.log(error);
            return null;
        }
    }

    async updateCustomerAfterPurchase(
        customerid: string,
        amountPaid: number,
        discordClient: Client,
        guildId: string,
        notifyChannel?: TextChannel | null
    ): Promise<{ oldRank: RankTier; newRank: RankTier; rankChanged: boolean }> {

        let customer: any = await ClientData.findOne({ customerid });
        if (!customer) {
            customer = await ClientData.create({ customerid });
        }

        const oldRankTier = getRankTierByName(customer.rank ?? "Customer");

        customer.boughts      += 1;
        customer.moneyInvested += amountPaid;

        const newRankTier = computeRank(customer.moneyInvested);
        customer.rank = newRankTier.name;

        await customer.save();

        const rankChanged = oldRankTier.name !== newRankTier.name;

        if (rankChanged) {
            // Assign Discord roles
            try {
                const guild  = await discordClient.guilds.fetch(guildId);
                const member = await guild.members.fetch(customerid).catch(() => null);

                if (member) {
                    const oldRoleId = (jConfig.json.roles as any)[oldRankTier.roleKey] as string;
                    const newRoleId = (jConfig.json.roles as any)[newRankTier.roleKey] as string;

                    if (oldRoleId) await member.roles.remove(oldRoleId).catch(() => {});
                    if (newRoleId) await member.roles.add(newRoleId).catch(() => {});
                }
            } catch (err) {
                console.error("[CustomerHandler] Role assignment error:", err);
            }

            const rankUpEmbed = new EmbedBuilder()
                .setColor(newRankTier.color)
                .setTitle(`${newRankTier.emoji}  Rank Up!`)
                .setDescription(
                    `> Congratulations <@${customerid}>! You have reached a new rank!\n` +
                    `> You are now a **${newRankTier.name}** customer! 🎉`
                )
                .addFields(
                    { name: "Previous Rank", value: `${oldRankTier.emoji}  ${oldRankTier.name}`, inline: true },
                    { name: "New Rank",      value: `${newRankTier.emoji}  ${newRankTier.name}`, inline: true }
                )
                .setTimestamp();

            // Notify inside the purchase/ticket channel
            if (notifyChannel) {
                await notifyChannel.send({ embeds: [rankUpEmbed] }).catch(() => {});
            }

            // Also post in the global rank-alerts channel (if configured)
            const alertChannelId = jConfig.json.channels.rankAlertsChannel;
            if (alertChannelId) {
                try {
                    const alertChannel = await discordClient.channels.fetch(alertChannelId) as TextChannel;
                    if (alertChannel) {
                        const globalAlert = new EmbedBuilder()
                            .setColor(newRankTier.color)
                            .setTitle(`${newRankTier.emoji}  New Rank Achieved!`)
                            .setDescription(
                                `> <@${customerid}> has reached the **${newRankTier.name}** rank!\n` +
                                `> **$${customer.moneyInvested.toFixed(2)}** invested · **${customer.boughts}** purchases`
                            )
                            .setTimestamp();

                        await alertChannel.send({ embeds: [globalAlert] }).catch(() => {});
                    }
                } catch {}
            }
        }

        return { oldRank: oldRankTier, newRank: newRankTier, rankChanged };
    }
}
