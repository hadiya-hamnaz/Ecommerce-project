function errorHandler(err, req, res, next) {
    res.status(500).json({
        message: err.message || "Internal Server Error",
        stack: err.stack,
        status: err.status || 500
    })
}

module.exports = errorHandler;