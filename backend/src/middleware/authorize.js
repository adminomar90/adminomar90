export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'لا توجد صلاحية كافية' });
    }
    next();
  };
}
