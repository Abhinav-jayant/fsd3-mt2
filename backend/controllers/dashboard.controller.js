const Item = require("../models/Item");

// GET /api/dashboard - Get item report statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalReports,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: "Lost" }),
      Item.countDocuments({ reportType: "Found" }),
      Item.countDocuments({ status: "Open" }),
      Item.countDocuments({ status: "Claimed" }),
      Item.countDocuments({ status: "Returned" }),
    ]);

    return res.status(200).json({
      totalReports,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Failed to fetch dashboard statistics" });
  }
};
