const notifications = [
  {
    id: 1,
    type: "Placement",
    message: "Microsoft Hiring",
    isRead: false,
    createdAt: new Date(),
  },
  {
    id: 2,
    type: "Event",
    message: "Hackathon",
    isRead: false,
    createdAt: new Date(),
  },
];

const getNotifications = (req, res) => {
  res.status(200).json({
    success: true,
    notifications,
  });
};

const markAsRead = (req, res) => {
  const id = parseInt(req.params.id);

  const notification = notifications.find((n) => n.id === id);

  if (!notification) {
    return res.status(404).json({
      success: false,
      message: "Notification not found",
    });
  }

  notification.isRead = true;

  res.status(200).json({
    success: true,
    notification,
  });
};

module.exports = {
  getNotifications,
  markAsRead,
};