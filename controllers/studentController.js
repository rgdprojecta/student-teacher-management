const Student = require("../models/Student");

exports.createStudent = async (req, res, next) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json({
            message: "Student created successfully",
            data: student
        });
    } catch (error) {
        next(error);
    }
};

exports.getStudents = async (req, res, next) => {
    try {
        const limit = 5;
        const totalCount = await Student.countDocuments();
        const totalPages = Math.ceil(totalCount / limit);
        const requestedPage = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
        const page = Math.min(requestedPage, Math.max(totalPages, 1));
        const students = await Student.find()
            .sort({ _id: 1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            count: totalCount,
            page,
            totalPages,
            limit,
            data: students
        });
    } catch (error) {
        next(error);
    }
};

exports.getStudentByEmail = async (req, res, next) => {
    try {
        const student = await Student.findOne({ email: req.query.email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({ data: student });
    } catch (error) {
        next(error);
    }
};

exports.getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({ data: student });
    } catch (error) {
        next(error);
    }
};

exports.updateStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
