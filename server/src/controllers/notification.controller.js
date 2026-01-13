const { createNotification, getNotifications } = require('../models/notification.model');

const getMyNotifications = (req, res) => {
    const role = req.user.role;
    try {
        const notifications = getNotifications(role);
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching notifications' });
    }
};

const sendNotification = (req, res) => {
    const { title, message, target_role } = req.body;

    if (!title || !message || !target_role) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        createNotification({ title, message, target_role });
        res.status(201).json({ message: 'Notification sent successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error sending notification' });
    }
};

module.exports = {
    getMyNotifications,
    sendNotification
};
