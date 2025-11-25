export const CONSTANT = {
  PASSWORD_HASH_SALT: 'JourneyFoods',
};

export const SERVER = {
  DISPLAY_COLOUR: true,
};

export const ENV = {
  PROD: 'production', // for live project
  DEV: 'development', // for develoment team
  LOCAL: 'local', // for backend
  STAGE: 'stage', // for client demo
};

export const JWT = {
  EXPIRY: 60 * 60 * 24 * 60, // 60 Days: 60*60*24*60
  TOKEN: {
    ADMIN: 'ADMIN',
    USER: 'USER',
    REFRESH_TOKEN: 'REFRESH_TOKEN',
  },
};

export const LANGUAGE = {
  EN: 'EN',
} as const;

export const COLLECTION = {
  USER: 'user',
  COMPANY: 'company',
  COMPANY_TYPES: 'company-types'
};

// a sample of how to use query options
export const SORT_BY = {
  PROJECT: {
    // any collection can have its own sort by options
    NAME: 'name',
    CREATED_AT: 'createdAt',
  },
};

export const SORT_ORDER = {
  ASC: 1,
  DESC: -1,
} as const;
