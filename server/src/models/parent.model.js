const { db } = require('../config/db');

const getChildren = (parentId) => {
    return db.prepare(`
        SELECT s.*, u.name 
        FROM students s 
        JOIN users u ON s.user_id = u.id 
        WHERE s.parent_id = ?
    `).all(parentId);
};

module.exports = {
    getChildren
};
