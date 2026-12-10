import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import Application from '@/models/Application';

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser || currentUser.role !== 'STUDENT') {
      return NextResponse.json({ error: 'Unauthorized access.' }, { status: 401 });
    }

    const body = await request.json();
    const { licenceNumber, preferredLocation, startDate, endDate } = body;

    if (!licenceNumber || !preferredLocation || !startDate || !endDate) {
      return NextResponse.json(
        { error: 'Please fill in all required fields including both dates.' },
        { status: 400 }
      );
    }

    const parsedStart = new Date(startDate);
    const parsedEnd = new Date(endDate);

    if (Number.isNaN(parsedStart.getTime()) || Number.isNaN(parsedEnd.getTime())) {
      return NextResponse.json({ error: 'Invalid date format provided.' }, { status: 400 });
    }

    if (parsedEnd < parsedStart) {
      return NextResponse.json(
        { error: 'End date cannot be earlier than the start date.' },
        { status: 400 }
      );
    }

    await connectDB();

    const application = await Application.findOneAndUpdate(
      { userId: currentUser.userId },
      {
        userId: currentUser.userId,
        licenceNumber: licenceNumber.toUpperCase().trim(),
        preferredLocation: preferredLocation.trim(),
        startDate: parsedStart,
        endDate: parsedEnd,
      },
      { new: true, upsert: true, runValidators: true }
    );

    return NextResponse.json(
      {
        message: 'Demo application details saved successfully.',
        application,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Application Submit Error:', error);
    return NextResponse.json(
      { error: 'Server error: Unable to save application details.' },
      { status: 500 }
    );
  }
}