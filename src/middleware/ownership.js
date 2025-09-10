module.exports = function ownershipOrAdmin(req, res, next) {
  const requester = req.user;
  const targetUserId = req.params.id;
  if (!requester) {
    return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Not authenticated' } });
  }
  const isOwner = String(requester.id) === String(targetUserId);
  const isAdmin = requester.role === 'Admin';
  if (!isOwner && !isAdmin) {
    return res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } });
  }
  return next();
}

