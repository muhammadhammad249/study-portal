import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  getFallbackApplication,
  getFallbackPayment,
  saveFallbackPayment,
} from "@/lib/fallbackStore";
import Application from "@/models/Application";
import Payment from "@/models/Payment";

const ALLOWED_METHODS = ["JAZZCASH", "EASYPAISA", "BANK_TRANSFER"];
const ALLOWED_MIME_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in again." },
        { status: 401 },
      );
    }

    const db = await connectDB();

    const application = db
      ? await Application.findOne({
          userId: currentUser.userId,
        }).lean()
      : getFallbackApplication(currentUser.userId);

    if (!application) {
      return NextResponse.json(
        { error: "Please save your booking preferences first (Step 01)." },
        { status: 400 },
      );
    }

    // Check if user already has a PENDING or APPROVED payment
    const existingActivePayment = db
      ? await Payment.findOne({
          userId: currentUser.userId,
          status: { $in: ["PENDING", "APPROVED"] },
        }).lean()
      : (() => {
          const p = getFallbackPayment(currentUser.userId);
          return p && (p.status === "PENDING" || p.status === "APPROVED")
            ? p
            : null;
        })();

    if (existingActivePayment) {
      return NextResponse.json(
        {
          error:
            existingActivePayment.status === "APPROVED"
              ? "Your payment is already approved."
              : "Your payment receipt is already submitted and pending admin review.",
        },
        { status: 409 },
      );
    }

    const formData = await request.formData();
    const paymentMethod = String(formData.get("paymentMethod") || "").trim();
    const amount = Number(formData.get("amount") || 5000);
    const transactionId = String(formData.get("transactionId") || "").trim();
    const receipt = formData.get("receipt");

    if (!ALLOWED_METHODS.includes(paymentMethod)) {
      return NextResponse.json(
        { error: "Please select a valid payment method." },
        { status: 400 },
      );
    }

    if (transactionId.length < 5 || transactionId.length > 50) {
      return NextResponse.json(
        { error: "Transaction ID must be between 5 and 50 characters." },
        { status: 400 },
      );
    }

    // Check duplicate Transaction ID across non-rejected payments
    const duplicateTid = await Payment.findOne({
      transactionId,
      status: { $ne: "REJECTED" },
    }).lean();

    if (duplicateTid) {
      return NextResponse.json(
        {
          error: `Transaction ID "${transactionId}" has already been used. Please enter a new Transaction ID.`,
        },
        { status: 409 },
      );
    }

    if (!receipt || typeof receipt === "string" || receipt.size === 0) {
      return NextResponse.json(
        { error: "Please attach your payment receipt screenshot." },
        { status: 400 },
      );
    }

    const fileExt = ALLOWED_MIME_TYPES[receipt.type];
    if (!fileExt) {
      return NextResponse.json(
        { error: "Only JPG, PNG, or WEBP images are allowed." },
        { status: 400 },
      );
    }

    if (receipt.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Receipt screenshot must be smaller than 5MB." },
        { status: 400 },
      );
    }

    // Save receipt locally inside public/uploads/receipts/
    const uploadDir = path.join(process.cwd(), "public", "uploads", "receipts");
    await mkdir(uploadDir, { recursive: true });

    const fileName = `${currentUser.userId}-${Date.now()}${fileExt}`;
    const filePath = path.join(uploadDir, fileName);

    const bytes = await receipt.arrayBuffer();
    await writeFile(filePath, Buffer.from(bytes));

    const receiptUrl = `/uploads/receipts/${fileName}`;

    let savedPayment;
    if (db) {
      // If a previous REJECTED record exists for this user, update it so unique userId index never conflicts
      const rejectedPayment = await Payment.findOne({
        userId: currentUser.userId,
        status: "REJECTED",
      });

      if (rejectedPayment) {
        rejectedPayment.paymentMethod = paymentMethod;
        rejectedPayment.amount = amount;
        rejectedPayment.transactionId = transactionId;
        rejectedPayment.receiptUrl = receiptUrl;
        rejectedPayment.status = "PENDING";
        rejectedPayment.rejectionReason = "";
        savedPayment = await rejectedPayment.save();
      } else {
        savedPayment = await Payment.create({
          userId: currentUser.userId,
          paymentMethod,
          amount,
          transactionId,
          receiptUrl,
          status: "PENDING",
        });
      }
    } else {
      savedPayment = saveFallbackPayment(currentUser.userId, {
        paymentMethod,
        amount,
        transactionId,
        receiptUrl,
      });
    }

    return NextResponse.json(
      {
        success: true,
        payment: JSON.parse(JSON.stringify(savedPayment)),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Payment upload error:", error);

    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "Duplicate payment or Transaction ID detected." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { error: "Failed to submit payment proof. Please try again." },
      { status: 500 },
    );
  }
}
