const { db } = require('../config/db');

const createNotification = (notification) => {
    const { title, message, target_role } = notification;
    const info = db.prepare('INSERT INTO notifications (title, message, target_role) VALUES (?, ?, ?)').run(title, message, target_role);
    return info.lastInsertRowid;
};

const getNotifications = (role) => {
    // Fetch notifications targeted to 'all' or specific role
    return db.prepare('SELECT * FROM notifications WHERE target_role = ? OR target_role = "all" ORDER BY created_at DESC').all(role);
};

module.exports = {
    createNotification,
    getNotifications
};
