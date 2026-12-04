const errorHanddler = (err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        errorName: err.name || "Internal",
        message: err.message || "Internal Server Error",
        details: err.details || null
    });
};

export default errorHanddler;