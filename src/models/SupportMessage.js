import mongoose from "mongoose";

const SupportMessageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ticketNumber: {
      type: String,
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        "PAYMENT_VERIFICATION",
        "CLOUD_BROWSER_ACCESS",
        "BOOKING_PREFERENCES",
        "GENERAL_INQUIRY",
      ],
      default: "GENERAL_INQUIRY",
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ["OPEN", "RESOLVED"],
      default: "OPEN",
    },
  },
  { timestamps: true }
);

export default mongoose.models.SupportMessage ||
  mongoose.model("SupportMessage", SupportMessageSchema);