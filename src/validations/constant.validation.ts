export const commonMessages = {
  'any.required': '{{#label}} is required',
  'string.base': '{{#label}} must be a string',
  'string.empty': '{{#label}} cannot be empty',
  'string.min': '{{#label}} must be at least {{#limit}} characters long',
  'string.max': '{{#label}} cannot exceed {{#limit}} characters',
  'string.pattern.base': '{{#label}} is invalid',
  'date.base': '{{#label}} must be a valid date',
  'number.base': '{{#label}} must be a number',
  'any.only': '{{#label}} must be one of the following values: {{#valids}}',
  'object.unknown': '{{#label}} is unrecognized keys',
};

export const passwordMessage = {
  'string.base': '{{#label}} must be a string',
  'string.empty': '{{#label}} cannot be empty',
  'string.pattern.base':
    '{{#label}} must be at least 8 characters long, and contain at least 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character (@ $ ! % * ? &)',
};

export const confirmPasswordMessage = {
  'string.base': '{{#label}} must be a string',
  'string.empty': '{{#label}} cannot be empty',
  'string.pattern.base':
    '{{#label}} must be at least 8 characters long, and contain at least 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character (@ $ ! % * ? &)',
};

export const verifyOtpMessage = {
  'any.required': '{{#label}} is required',
  'string.base': '{{#label}} must be a string',
  'string.empty': '{{#label}} cannot be empty',
  'string.length': '{{#label}} must be exactly 24 characters',
  'string.hex': '{{#label}} must be a valid hex string',
  'string.pattern.base': '{{#label}} must be a 4-digit number',
};

export const dsrMessage = {
  'any.required': '{{#label}} is required',
  'string.empty': '{{#label}} cannot be empty',
  'string.hex': '{{#label}} must be a valid hexadecimal string',
  'string.length': '{{#label}} must be exactly {{#limit}} characters long',
  'number.min': '{{#label}} must be greater than or equal to {{#limit}}',
  'number.max': '{{#label}} must be less than to {{#limit}}',
  'date.base': '{{#label}} must be a valid date',
};

export const validMessage = {
  'any.only': '{{#label}} must be one of the following values {{#valids}}',
};
