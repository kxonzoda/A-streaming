// middlewares/errorMiddleware.js

// Yo‘llar topilmaganda ishlaydi
const notFound = (req, res, next) => {
  const error = new Error(`Yo‘l topilmadi - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Umumiy xatolikni qaytaradi
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { notFound, errorHandler };
