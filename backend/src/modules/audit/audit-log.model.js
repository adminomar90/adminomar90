import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema(
  {
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: String },
    metadata: { type: Object, default: {} },
  },
  { timestamps: true }
);

export const AuditLogModel = mongoose.model('AuditLog', auditLogSchema);
