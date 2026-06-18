import mongoose from "mongoose";
const Schema = mongoose.Schema;
import { v4 as uuidv4 } from "uuid";

const Product = new Schema({
  id: {
    type: String,
    default: uuidv4,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  builder: {
    type: String,
    required: true,
  },
  isunique: {
    type: Boolean,
    required: true,
    default: false,
  },
  pricereal: {
    type: String,
    required: true,
  },
  pricedollar: {
    type: String,
    required: true,
  },
  dimensions: {
    type: String,
    required: true,
  },
  download: {
    type: String,
    required: true,
  },
  color: {
    type: String,
  },
  image: {
    type: String,
    required: true,
  },
  messageid: {
    type: String,
  },
});

mongoose.model("productkingbuilds", Product);
