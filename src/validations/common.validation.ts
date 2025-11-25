import Joi from 'joi';
import { SORT_ORDER } from '../common/constants';

export const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1).optional(),
  limit: Joi.number().integer().min(1).max(100).default(10).optional(),
});

export const queryOptionSchema = Joi.object({
  search: Joi.string().optional(),
  sortOrder: Joi.string()
    .custom((value: keyof typeof SORT_ORDER, helper) => {
      if (!Object.keys(SORT_ORDER).includes(value)) {
        return helper.error('sort.valid');
      }
      return SORT_ORDER[value];
    }, 'returning the corresponding numeric value for the sort order')
    .optional()
    .messages({ 'sort.valid': `Sort order must one of from [${Object.keys(SORT_ORDER)}]` }),
});

export const idValidation = Joi.object().keys({
  id: Joi.string().hex().length(24).required(),
});

export const idOptionalValidation = Joi.object().keys({
  id: Joi.string().hex().length(24).optional(),
});
