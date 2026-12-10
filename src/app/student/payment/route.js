import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Application from "@/models/Application";
import Payment from "@/models/Payment";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser || currentUser.role !== "STUDENT") {
      return NextResponse.json(
        { error: "Unauthorized access." },
        { status: 401 },
      );
    }

    await connectDB();

    const application = await Application.findOne({
      userId: currentUser.userId,
    });
    if (!application) {
      return NextResponse.json(
        {
          error:
            "Please submit your booking details before uploading payment proof.",
        },
        { status: 400 },
      );
    }

    const existingActivePayment = await Payment.findOne({
      userId: currentUser.userId,
      status: { $in: ["PENDING", "APPROVED"] },
    });

    if (existingActivePayment) {
      return NextResponse.json(
        { error: "You already have a payment under review or approved." },
        { status: 409 },
      );
    }

    const formData = await request.formData();
    const paymentMethod = formData.get("paymentMethod");
    const amount = Number(formData.get("amount"));
    const transactionId = formData.get("transactionId")?.toString().trim();
    const receiptFile = formData.get("receipt");

    if (
      !paymentMethod ||
      !["JAZZCASH", "EASYPAISA", "BANK_TRANSFER"].includes(paymentMethod)
    ) {
      return NextResponse.json(
        { error: "Please select a valid payment method." },
        { status: 400 },
      );
    }

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid payment amount." },
        { status: 400 },
      );
    }

    if (!transactionId || transactionId.length < 4) {
      return NextResponse.json(
        { error: "Please enter a valid Transaction ID (TID)." },
        { status: 400 },
      );
    }

    if (!receiptFile || typeof receiptFile === "string") {
      return NextResponse.json(
        { error: "Please upload a payment receipt screenshot." },
        { status: 400 },
      );
    }

    if (!ALLOWED_TYPES.includes(receiptFile.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, or WEBP images are allowed." },
        { status: 400 },
      );
    }

    if (receiptFile.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Screenshot file size must be less than 5MB." },
        { status: 400 },
      );
    }

    // Duplicate TID check
    const duplicateTid = await Payment.findOne({ transactionId });
    if (duplicateTid) {
      return NextResponse.json(
        { error: "This Transaction ID (TID) has already been submitted." },
        { status: 409 },
      );
    }

    // Save receipt image inside public/uploads
    const bytes = await receiptFile.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const ext =
      receiptFile.type === "image/png"
        ? "png"
        : receiptFile.type === "image/webp"
          ? "webp"
          : "jpg";
    const fileName = `receipt_${currentUser.userId}_${crypto.randomBytes(6).toString("hex")}.${ext}`;
    const filePath = path.join(uploadDir, fileName);

    await writeFile(filePath, buffer);

    const payment = await Payment.create({
      userId: currentUser.userId,
      paymentMethod,
      amount,
      transactionId,
      receiptUrl: `/uploads/${fileName}`,
      status: "PENDING",
    });

    return NextResponse.json(
      {
        message:
          "Payment proof submitted successfully and is pending verification.",
        payment,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Payment Upload Error:", error);
    return NextResponse.json(
      { error: "Server error: Unable to process payment submission." },
      { status: 500 },
    );
  }
}
