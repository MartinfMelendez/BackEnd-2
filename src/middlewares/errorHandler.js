const errorHanddler = (err, req, res, next) => {

    if (err.code === 11000) {
        return res.status(409).json({
            message: 'El email ya se encuentra registrado'
        });
    }

    res.status(err.statusCode || 500).json({
        success: false,
        errorName: err.name || "Internal",
        message: err.message || "Internal Server Error",
        details: err.details || null
    });
};

export default errorHanddler;