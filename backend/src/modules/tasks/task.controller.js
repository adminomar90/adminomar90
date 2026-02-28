import { TaskModel } from './task.model.js';
import { TASK_STATUS } from '../../shared/constants.js';
import { calculateTaskPoints, awardPoints } from '../gamification/points.service.js';
import { writeAuditLog } from '../audit/audit.service.js';

export async function createTask(req, res) {
  const task = await TaskModel.create(req.body);
  await writeAuditLog({
    actorId: req.user.id,
    action: 'create_task',
    entity: 'Task',
    entityId: String(task._id),
    metadata: { title: task.title },
  });
  res.status(201).json(task);
}

export async function submitTaskForApproval(req, res) {
  const task = await TaskModel.findByIdAndUpdate(
    req.params.id,
    { status: TASK_STATUS.SUBMITTED, actualHours: req.body.actualHours },
    { new: true }
  );

  await writeAuditLog({
    actorId: req.user.id,
    action: 'submit_task',
    entity: 'Task',
    entityId: String(task._id),
  });

  res.json(task);
}

export async function approveTask(req, res) {
  const task = await TaskModel.findById(req.params.id);
  task.status = TASK_STATUS.APPROVED;
  task.qualityScore = req.body.qualityScore ?? task.qualityScore;
  task.approvedBy = req.user.id;
  task.approvedAt = new Date();
  await task.save();

  const points = calculateTaskPoints(task);
  await awardPoints(task.assignedTo, points);

  await writeAuditLog({
    actorId: req.user.id,
    action: 'approve_task',
    entity: 'Task',
    entityId: String(task._id),
    metadata: { points },
  });

  res.json({ task, pointsAwarded: points });
}

export async function getMyTasks(req, res) {
  const tasks = await TaskModel.find({ assignedTo: req.user.id }).sort({ createdAt: -1 });
  res.json(tasks);
}
