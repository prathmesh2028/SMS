const { getChildren } = require('../models/parent.model');
const { getStudentAttendance, getStudentMarks } = require('../models/student.model');

const getMyChildren = (req, res) => {
    // In our simplified DB, parent_id in students table refers to the User ID of the parent
    const parentId = req.user.id;
    const children = getChildren(parentId);

    // For each child, fetch attendance and marks
    const childrenData = children.map(child => {
        const attendance = getStudentAttendance(child.id);
        const marks = getStudentMarks(child.id);
        return {
            ...child,
            attendance,
            marks
        };
    });

    res.json(childrenData);
};

module.exports = {
    getMyChildren
};
