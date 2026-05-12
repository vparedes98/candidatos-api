const errorHandler = (err, req,res, next) => {
    const status = err.statusCode || 500;
    res.status(status).json({
        message: err.message || "Error del servidorr",
    });
}

module.exports = errorHandler;