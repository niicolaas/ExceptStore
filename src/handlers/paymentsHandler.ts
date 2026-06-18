import mongoose from "mongoose";
import "../models/Payments";
import { IPayment } from "../objects/IPayment";
const Payments = mongoose.model("kingbuildspayments");

export default class paymentsHandler {
  async createPayment(
    userid: string,
    paymentId: string,
    ticketChannelId: string,
    productId: string
  ) {
    await Payments.create({
      userid: userid,
      paymentid: paymentId,
      ticketchannelid: ticketChannelId,
      productid: productId,
    }).catch(console.log);
  }

  async getPaymentByUserId(userid: string): Promise<IPayment | null> {
    try {
      const payment = await Payments.findOne({ userid: userid }).exec();

      return payment;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async getPaymentByPaymentId(paymentid: string): Promise<IPayment | null> {
    try {
      const payment = await Payments.findOne({ paymentid: paymentid }).exec();

      return payment;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async getPaymentByticketChannelId(
    ticketchannelid: string
  ): Promise<IPayment | null> {
    try {
      const payment = await Payments.findOne({
        ticketchannelid: ticketchannelid,
      }).exec();

      return payment;
    } catch (error) {
      console.log(error);
      return null;
    }
  }
}
