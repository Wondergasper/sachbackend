const User = require('../models/User');

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findOne({ _id: id, deleted: false });
    if (!user) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } });
    return res.status(200).json({ success: true, data: user.toSafeObject() });
  } catch (err) {
    return next(err);
  }
};

exports.updateById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    delete updates.password; // prevent raw password update here
    delete updates.role; // role changes should be admin-only via a dedicated route

    const user = await User.findOneAndUpdate(
      { _id: id, deleted: false },
      { $set: updates },
      { new: true }
    );

    if (!user) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } });
    return res.status(200).json({ success: true, data: user.toSafeObject() });
  } catch (err) {
    return next(err);
  }
};

exports.softDeleteById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findOneAndUpdate(
      { _id: id, deleted: false },
      { $set: { deleted: true, deletedAt: new Date() } },
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } });
    return res.status(200).json({ success: true, data: { id: user._id, deleted: true } });
  } catch (err) {
    return next(err);
  }
};
