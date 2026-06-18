import mongoose from "mongoose";
import "../models/Cupom";
import { ICupom } from "../objects/ICupom";
const Cupom = mongoose.model("cupomkingbuilds");

export default class cupomHandler {
  async createCupom(
    cupom: string,
    discount: number,
    timecreated: number,
    duration: number
  ) {
    await Cupom.create({
      cupom: cupom,
      discount: discount,
      timecreated: timecreated,
      duration: duration,
    }).catch(console.log);
  }

  async getCupom(cupom: string): Promise<ICupom | null> {
    try {
      const cupomData = await Cupom.findOne({ cupom: cupom }).exec();

      return cupomData;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async deleteCupom(cupom: string) {
    await Cupom.deleteOne({ cupom: cupom }).catch(console.log);
  }

  async getCupomList(): Promise<ICupom[] | null> {
    try {
      const cupomDataList = await Cupom.find().exec();

      return cupomDataList;
    } catch (error) {
      console.log(error);
      return null;
    }
  }
}
