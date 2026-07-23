import Joi from 'joi';

const aboutSchema = Joi.object({
  body: Joi.object({
    heroTitle: Joi.string().trim().allow('', null),
    heroSubtitle: Joi.string().trim().allow('', null),
    summary: Joi.string().trim().allow('', null),
    highlights: Joi.array().items(Joi.string().trim()).default([]),
    contactCallout: Joi.string().trim().allow('', null),
    socialLinks: Joi.array().items(Joi.object({ label: Joi.string().trim().required(), url: Joi.string().uri().required() })).default([]),
    metadata: Joi.object({
      seoTitle: Joi.string().trim().allow('', null),
      seoDescription: Joi.string().trim().allow('', null)
    }).default({})
  })
});

export const aboutValidation = {
  update: aboutSchema
};
