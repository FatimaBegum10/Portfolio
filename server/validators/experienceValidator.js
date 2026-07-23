import Joi from 'joi';

const idRule = Joi.string().hex().length(24).required();

const experienceSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().trim().required(),
    company: Joi.string().trim().required(),
    location: Joi.string().trim().allow('', null),
    type: Joi.string().valid('full-time', 'contract', 'freelance', 'internship', 'personal').default('full-time'),
    startDate: Joi.string().trim().allow('', null),
    endDate: Joi.string().trim().allow('', null),
    summary: Joi.string().trim().allow('', null),
    bullets: Joi.array().items(Joi.string().trim()).default([]),
    order: Joi.number().integer().min(0).default(0)
  })
});

export const experienceValidation = {
  getOne: Joi.object({ params: Joi.object({ id: idRule }) }),
  delete: Joi.object({ params: Joi.object({ id: idRule }) }),
  create: experienceSchema,
  update: experienceSchema.keys({ body: Joi.object({}).min(1) })
};
