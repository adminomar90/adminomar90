import { AuditLogModel } from './audit-log.model.js';

export async function writeAuditLog({ actorId, action, entity, entityId, metadata = {} }) {
  return AuditLogModel.create({ actorId, action, entity, entityId, metadata });
}
