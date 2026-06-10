const errorMiddleware = (err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: err.status || false,
        message: err.message,
        error: process.env.NODE_ENV === "development"
            ? err.stack
            : undefined
    });
};

module.exports = errorMiddleware;