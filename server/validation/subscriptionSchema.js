const { z } = require("zod");

const subscribeSchema = z.object({
  params: z.object({
    planId: z.string().min(1)
  })
});

module.exports = { subscribeSchema };
