import Joi from 'joi';

const idRule = Joi.string().hex().length(24).required();

const skillSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().trim().required(),
    category: Joi.string().trim().allow('', null),
    level: Joi.string().valid('beginner', 'intermediate', 'advanced', 'expert').default('advanced'),
    order: Joi.number().integer().min(0).default(0),
    icon: Joi.string().trim().allow('', null),
    color: Joi.string().trim().allow('', null)
  })
});

export const skillValidation = {
  getOne: Joi.object({ params: Joi.object({ id: idRule }) }),
  delete: Joi.object({ params: Joi.object({ id: idRule }) }),
  create: skillSchema,
  update: skillSchema.keys({ body: Joi.object({}).min(1) })
};
