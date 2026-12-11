import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    sessionLabel: {
      type: String,
      required: true,
      trim: true,
    },
    browserUrl: {
      type: String,
      required: [true, 'Cloud browser URL is required'],
      trim: true,
    },
    uniqueToken: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'PAUSED', 'CLOSED'],
      default: 'ACTIVE',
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
    startDate: {
      type: String,
      default: '',
    },
    endDate: {
      type: String,
      default: '',
    },
    foundSlot: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Session || mongoose.model('Session', SessionSchema);