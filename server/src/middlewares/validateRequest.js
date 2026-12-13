function validateRequest(schema, source = 'body') {
  return (req, res, next) => {
    const parsed = schema.safeParse(req[source]);
    if (!parsed.success) {
      return res.status(400).json({
        message: 'Помилка валідації вхідних даних (Zod Strict)',
        errors: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }))
      });
    }
    req[source] = parsed.data;
    next();
  };
}

module.exports = { validateRequest };