import Joi from 'joi';

const idRule = Joi.string().hex().length(24).required();

const testimonialSchema = Joi.object({
  body: Joi.object({
    author: Joi.string().trim().required(),
    role: Joi.string().trim().allow('', null),
    company: Joi.string().trim().allow('', null),
    quote: Joi.string().trim().required(),
    avatarAsset: Joi.string().hex().length(24).allow('', null),
    featured: Joi.boolean().default(false),
    order: Joi.number().integer().min(0).default(0)
  })
});

export const testimonialValidation = {
  getOne: Joi.object({ params: Joi.object({ id: idRule }) }),
  delete: Joi.object({ params: Joi.object({ id: idRule }) }),
  create: testimonialSchema,
  update: testimonialSchema.keys({ body: Joi.object({}).min(1) })
};
