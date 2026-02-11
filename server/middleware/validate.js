const validate = (schema) => (req, res, next) => {
  try {
    const parsed = schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (parsed.body) req.body = parsed.body;
    if (parsed.params) req.params = parsed.params;
    if (parsed.query) req.query = parsed.query;

    next();
  } catch (err) {
    console.log(err);
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: err.errors?.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
    });
  }
};

module.exports = { validate };
