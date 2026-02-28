import mongoose from 'mongoose';
import { GOAL_PERIOD } from '../../shared/constants.js';

const goalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    period: { type: String, enum: Object.values(GOAL_PERIOD), required: true },
    target: { type: Number, required: true },
    progress: { type: Number, default: 0 },
    rewardPoints: { type: Number, default: 50 },
  },
  { timestamps: true }
);

export const GoalModel = mongoose.model('Goal', goalSchema);
