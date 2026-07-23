import Joi from 'joi';

export const contactValidation = {
  send: Joi.object({
    body: Joi.object({
      name: Joi.string().trim().required(),
      email: Joi.string().trim().email().required(),
      subject: Joi.string().trim().required(),
      message: Joi.string().trim().required(),
      attachment: Joi.any().optional()
    })
  })
};
