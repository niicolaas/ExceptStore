import { Client, TextChannel } from "discord.js";
import mongoose from "mongoose";
import productsHandler from "../handlers/productsHandler";
import customerHandler from "../handlers/customerHandler";
import "../models/StoreData";
import { IProduct } from "../objects/IProduct";

const StoreData = mongoose.model("storedatakingbuilds");

export default async (
    ticketchannelid: string,
    product: IProduct,
    client: Client
) => {
    const productService  = new productsHandler();
    const customerService = new customerHandler();

    const channel = (await client.channels.fetch(ticketchannelid)) as TextChannel;
    const userid  = channel.topic;
    const guildId = channel.guild?.id;
    const amountPaid = Number(product.pricedollar);

    // Deliver product and send download link
    await productService.sendProduct(client, channel, product);

    // Update customer stats, rank, and role
    if (userid && guildId) {
        await customerService.updateCustomerAfterPurchase(
            userid,
            amountPaid,
            client,
            guildId,
            channel
        );
    }

    // Update monthly store revenue
    const date  = new Date();
    const month = date.getMonth();
    const year  = date.getFullYear();

    let storeData = await StoreData.findOne({ year, month });
    if (!storeData) storeData = await StoreData.create({ year, month });

    storeData.purchases   += 1;
    storeData.totalearned += amountPaid;
    await storeData.save();
};
