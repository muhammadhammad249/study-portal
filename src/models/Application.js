import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    licenceNumber: {
      type: String,
      uppercase: true,
      trim: true,
      default: '',
    },
    preferredLocation: {
      type: String,
      required: [true, 'Preferred location is required'],
      trim: true,
    },
    centres: {
      type: [
        {
          id: String,
          name: String,
          postcode: String,
        },
      ],
      default: [],
    },
    alertNumbers: {
      type: [
        {
          name: String,
          countryCode: String,
          number: String,
        },
      ],
      default: [],
    },
    agreedTerms: {
      type: Boolean,
      default: false,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    status: {
      type: String,
      enum: ['SUBMITTED', 'IN_PROGRESS', 'COMPLETED'],
      default: 'SUBMITTED',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);