import Joi from 'joi';

const idRule = Joi.string().hex().length(24).required();

const projectSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().trim().required(),
    slug: Joi.string().trim().lowercase().required(),
    summary: Joi.string().trim().allow('', null),
    description: Joi.string().trim().allow('', null),
    tags: Joi.array().items(Joi.string().trim()).default([]),
    techStack: Joi.array().items(Joi.string().trim()).default([]),
    status: Joi.string().valid('draft', 'published', 'archived').default('published'),
    link: Joi.string().uri().allow('', null),
    source: Joi.string().uri().allow('', null),
    featured: Joi.boolean().default(false),
    meta: Joi.object({
      role: Joi.string().trim().allow('', null),
      year: Joi.string().trim().allow('', null)
    }).default({})
  })
});

export const projectValidation = {
  getOne: Joi.object({ params: Joi.object({ id: idRule }) }),
  delete: Joi.object({ params: Joi.object({ id: idRule }) }),
  create: projectSchema,
  update: projectSchema.keys({ body: Joi.object({}).min(1) })
};
