const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["Electronics", "Wallet/Purse", "Keys", "Documents", "Clothing", "Jewelry", "Bag", "Pet", "Other"],
    },
    type: { type: String, required: true, enum: ["lost", "found"] },
    location: { type: String, required: true },
    date: { type: Date, required: true },
    contact: { type: String, required: true },
    image: { type: String, default: "" },
    status: { type: String, enum: ["open", "claimed", "resolved"], default: "open" },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
