import mongoose from "mongoose";
import "../models/Product";
import { IProduct } from "../objects/IProduct";
import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Client,
  TextChannel,
} from "discord.js";
import jConfig from "../config/jConfig";
const Product = mongoose.model("productkingbuilds");

export default class productsHandler {
  async createProduct(
    name: String,
    description: String,
    builder: String,
    isunique: Boolean,
    pricereal: String,
    pricedollar: String,
    dimensions: String,
    download: String,
    color: String,
    image: String
  ) {
    Product.create({
      name: name,
      description: description,
      builder: builder,
      isunique: isunique,
      pricereal: pricereal,
      pricedollar: pricedollar,
      dimensions: dimensions,
      download: download,
      color: color,
      image: image,
    }).catch(console.log);
  }

  async editProductMessageIdByName(productname: string, messageid: string) {
    try {
      const product = await this.getProductByName(productname);

      if (!product) return;

      product.messageid = messageid;

      product.save();
    } catch (error) {
      console.log(error);
    }
  }

  async getProductByName(productname: string): Promise<IProduct | null> {
    try {
      const product = Product.findOne({ name: productname }).exec();

      return product;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async getProductById(productid: string): Promise<IProduct | null> {
    try {
      const product = Product.findOne({ id: productid }).exec();

      return product;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async getProductByMessageId(messageid: string): Promise<IProduct | null> {
    try {
      const product = Product.findOne({ messageid: messageid }).exec();

      return product;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async deleteProductByName(productname: string) {
    Product.deleteOne({ name: productname }).catch(console.log);
  }

  async deleteProductByMessageId(messageid: string) {
    Product.deleteOne({ messageid: messageid }).catch(console.log);
  }

  async deleteProductMessage(client: Client, messageid: string) {
    const channel = (await client.channels.fetch(
      jConfig.json.channels.storeChannel
    )) as TextChannel;
    const message = await channel.messages.fetch(messageid);
    await message.delete();
  }

  async sendProduct(client: Client, channel: TextChannel, product: IProduct) {
    const closeTicketBtn = new ButtonBuilder()
      .setCustomId(`closeTicket`)
      .setLabel(`Fechar ticket`)
      .setStyle(ButtonStyle.Danger);

    await channel.send({
      content: ` Boa! Pagamento aprovado, aqui está o seu link para download(não compartilhe com ninguém): ||${product.download}||`,
      components: [
        new ActionRowBuilder<ButtonBuilder>().addComponents(closeTicketBtn),
      ],
    });

    if (product?.isunique) {
      await this.deleteProductByMessageId(product.messageid);
      await this.deleteProductMessage(client, product?.messageid);
    }
  }
}
