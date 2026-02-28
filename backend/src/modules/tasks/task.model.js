import mongoose from 'mongoose';
import { TASK_STATUS } from '../../shared/constants.js';

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: Object.values(TASK_STATUS), default: TASK_STATUS.TODO },
    priority: { type: Number, min: 1, max: 5, default: 3 },
    estimatedHours: { type: Number, default: 4 },
    actualHours: Number,
    qualityScore: { type: Number, min: 1, max: 5, default: 3 },
    dueDate: Date,
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: Date,
  },
  { timestamps: true }
);

export const TaskModel = mongoose.model('Task', taskSchema);
