import { MercadoPagoConfig, Payment } from "mercadopago";
import { config } from "dotenv";
import { Client } from "discord.js";
import paymentApproved from "./paymentApproved";
import { IProduct } from "../objects/IProduct";

config();

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_TOKEN!,
  options: { timeout: 1200000 },
});

const payment = new Payment(client);

export default async (
  client: Client,
  ticketChannelId: string,
  paymentId: string,
  product: IProduct
) => {
  const interval = setInterval(async () => {
    try {
      const response: any = await payment.get({ id: paymentId });
      const status = response.status; // e.g., "pending", "approved", "rejected"
      const createdAt = new Date(response.date_created);
      const now = new Date();
      const diffInMinutes = (now.getTime() - createdAt.getTime()) / 60000;

      console.log(`Payment Status: ${status}`);

      if (status === "rejected" || diffInMinutes > 20) {
        await payment.cancel({ id: paymentId });
        console.log(
          `Pagamento ${paymentId} cancelado devido a timeout ou rejeição.`
        );
        clearInterval(interval); // Stop checking once canceled
      } else if (status === "approved") {
        await paymentApproved(ticketChannelId, product, client);
        console.log(`Pagamento ${paymentId} aprovado.`);
        clearInterval(interval); // Stop checking once approved
      }
    } catch (error) {
      console.error("Erro ao buscar ou cancelar pagamento:", error);
      clearInterval(interval); // Stop in case of a fatal error
    }
  }, 5000);
};
