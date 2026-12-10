import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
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

    await connectDB();

    // 1. Ensure Step 01 (Application) is completed first
    const application = await Application.findOne({
      userId: currentUser.userId,
    }).lean();

    if (!application) {
      return NextResponse.json(
        {
          error:
            "Please save your booking preferences before submitting payment.",
        },
        { status: 400 },
      );
    }

    // 2. Prevent duplicate active/pending submissions
    const activePayment = await Payment.findOne({
      userId: currentUser.userId,
      status: { $in: ["PENDING", "APPROVED"] },
    }).lean();

    if (activePayment) {
      return NextResponse.json(
        {
          error:
            activePayment.status === "APPROVED"
              ? "Your payment is already verified."
              : "You already have a payment under admin review.",
        },
        { status: 400 },
      );
    }

    // 3. Parse FormData
    const formData = await request.formData();
    const paymentMethod = String(formData.get("paymentMethod") || "").trim();
    const amount = Number(formData.get("amount") || 5000);
    const transactionId = String(formData.get("transactionId") || "").trim();
    const receipt = formData.get("receipt");

    if (!ALLOWED_METHODS.includes(paymentMethod)) {
      return NextResponse.json(
        { error: "Invalid payment method selected." },
        { status: 400 },
      );
    }

    if (amount !== 5000) {
      return NextResponse.json(
        { error: "Invalid fee amount. Required amount is PKR 5,000." },
        { status: 400 },
      );
    }

    if (transactionId.length < 6 || transactionId.length > 50) {
      return NextResponse.json(
        { error: "Please enter a valid Transaction ID (6 to 50 characters)." },
        { status: 400 },
      );
    }

    // 4. Prevent reusing an already submitted Transaction ID
    const duplicateTid = await Payment.findOne({
      transactionId,
      status: { $ne: "REJECTED" },
    }).lean();

    if (duplicateTid) {
      return NextResponse.json(
        { error: "This Transaction ID has already been submitted." },
        { status: 400 },
      );
    }

    // 5. Validate receipt image file
    if (!receipt || typeof receipt === "string" || receipt.size === 0) {
      return NextResponse.json(
        { error: "Please upload a valid payment receipt screenshot." },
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
        { error: "Receipt image must be smaller than 5MB." },
        { status: 400 },
      );
    }

    // 6. Save file locally to public/uploads/receipts/
    const uploadDir = path.join(process.cwd(), "public", "uploads", "receipts");
    await mkdir(uploadDir, { recursive: true });

    const fileName = `${currentUser.userId}-${Date.now()}${fileExt}`;
    const filePath = path.join(uploadDir, fileName);

    const bytes = await receipt.arrayBuffer();
    await writeFile(filePath, Buffer.from(bytes));

    const receiptUrl = `/uploads/receipts/${fileName}`;

    // 7. Create Payment record in MongoDB
    const payment = await Payment.create({
      userId: currentUser.userId,
      paymentMethod,
      amount,
      transactionId,
      receiptUrl,
      status: "PENDING",
    });

    return NextResponse.json(
      {
        success: true,
        payment: JSON.parse(JSON.stringify(payment)),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Local payment submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit payment proof. Please try again." },
      { status: 500 },
    );
  }
}
