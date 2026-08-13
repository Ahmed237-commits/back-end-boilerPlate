const { z } = require("zod");

const createUser = {
  body: z.object({
    name: z.string().trim(),

    email: z.string().email().trim().toLowerCase(),

    password: z.string().min(8),
  }),
};

const updateUser = {
  params: z.object({
    userId: z.string(),
  }),

  body: z.object({
    name: z.string().trim().optional(),

    email: z.string().email().trim().toLowerCase().optional(),
  }),
};

const getUser = {
  params: z.object({
    userId: z.string(),
  }),
};
const queryUsers = {
  query: z.object({
    name: z.string().optional(),
    email: z.string().email().optional(),
    role: z.string().optional(),

    sortBy: z.string().optional(),

    limit: z.coerce
      .number()
      .int()
      .positive()
      .max(100)
      .optional(),

    page: z.coerce
      .number()
      .int()
      .positive()
      .optional(),

    populate: z.string().optional(),
  }),
};
const deleteUser = {
  params: z.object({
    userId: z.string(),
  }),
};
module.exports = {
  createUser,
  updateUser,
  getUser,
  queryUsers,
  deleteUser,
};