const { USER_ROLES } = require('../models/User');

function allowRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Not authenticated' } });
    }
    const hasAccess = allowedRoles.includes(req.user.role);
    if (!hasAccess) {
      return res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } });
    }
    return next();
  };
}

module.exports = allowRoles;
