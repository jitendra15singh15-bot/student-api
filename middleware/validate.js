module.exports = (req, res, next) => {
    const { name, course, age } = req.body;

    if (!name || !course || age === undefined) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (typeof age !== "number" || age <= 0) {
        return res.status(400).json({
            message: "Age must be a positive number"
        });
    }

    next();
};