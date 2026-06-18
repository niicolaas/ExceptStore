import { config } from "dotenv";
import { MercadoPagoConfig, Payment } from "mercadopago";
//import fs from "fs";
import { Client, EmbedBuilder } from "discord.js";
import { v4 as uuidv4 } from "uuid";
import pixPaymentVerifier from "./pixPaymentVerifier";
import paymentsHandler from "../handlers/paymentsHandler";
import productsHandler from "../handlers/productsHandler";

config();

export default async (
  clientDc: Client,
  interaction: any,
  price: number,
  name: string
) => {
  // Step 2: Initialize the client object
  const client = new MercadoPagoConfig({
    accessToken: `${process.env.MP_TOKEN}`,
    options: { timeout: 1200000 },
  });

  // Step 3: Initialize the API object
  const payment = new Payment(client);

  // Step 4: Create the request object
  const body = {
    transaction_amount: price,
    description: `${name}`,
    payment_method_id: "pix",
    payer: {
      email: "test@gmail.com",
    },
  };

  // Step 5: Create request options object - Optional
  const requestOptions = { idempotencyKey: uuidv4() };

  // Step 6: Make the request
  payment
    .create({ body, requestOptions })
    .then(async (response: any) => {
      console.log(response);

      const qrCodeBase64 =
        response.point_of_interaction.transaction_data.qr_code_base64;

      const paymentId = response.id;

      // Substitua 'suaImagemBase64Aqui' pelo seu código base64 real
      const base64Image = qrCodeBase64;

      // Crie um Buffer a partir do código base64
      const buffer = Buffer.from(base64Image, "base64");

      // Salve o Buffer como um arquivo local (opcional)
      //fs.writeFileSync("imagem.png", buffer);

      const paymentMessage = new EmbedBuilder()
        .setTitle("<:Sugesto:1132363314849120376> Pagamento por Pix")
        .setDescription("Efetue o pagamento com as informações abaixo:")
        .setFields(
          {
            name: "<:Dinheiro:1132363035290374154> Valor: ",
            value: `${price}`,
          },
          {
            name: "<:pix:1173790150506070126> Pix Copia e Cola: ",
            value: `${response.point_of_interaction.transaction_data.qr_code}`,
          }
        )
        .setImage("attachment://imagem.png")
        .setColor("#50C878")
        .setTimestamp();

      // Envie a imagem no canal
      await interaction.channel.send({
        embeds: [paymentMessage],
        files: [{ attachment: buffer, name: "imagem.png" }],
      });

      const paymentService = new paymentsHandler();
      const productService = new productsHandler();

      const product = await productService.getProductByName(name);

      await paymentService.createPayment(
        interaction.user.id,
        paymentId,
        interaction.channel.id,
        product?.id
      );

      if (!product) return;

      await pixPaymentVerifier(
        clientDc,
        interaction.channel.id,
        paymentId,
        product
      );
    })
    .catch(console.log);
};
