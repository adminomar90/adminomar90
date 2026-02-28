export function mockAuth(req, _res, next) {
  // Replace with JWT middleware in production
  req.user = {
    id: req.headers['x-user-id'] || '66b3f1ce03f3dbb8853e1740',
    role: req.headers['x-user-role'] || 'مدير المشاريع',
  };
  next();
}
