const successResponse = (res, statusCode = 200, data = null, message = "Success") => {
    return res.status(statusCode).json({
        status: true,
        message,
        data
    })
}

module.exports = successResponse