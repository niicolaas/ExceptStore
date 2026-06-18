import { Document } from "mongoose";

export interface ICupom extends Document {
  cupom: string;
  discount: number;
  timecreated: number;
  duration: number;
}
