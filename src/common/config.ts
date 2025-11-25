/**
 *  @description all configurations for application
 */

import { config } from 'dotenv';
import { ENV } from './constants';

// system error message codes for debugging
export const SYS_ERR = {
  NODE_ENV_INVALID: 100,
  BOOTSTRAP_ERROR: 101,
  MONGO_CONN_FAILED: 103,
};

const envList = Object.values(ENV);
if (process.env.NODE_ENV && envList.includes(process.env.NODE_ENV)) {
  config({ path: `bin/.env.${process.env.NODE_ENV}` });
} else {
  console.error('Invalid NODE_ENV');
  process.exit(SYS_ERR.NODE_ENV_INVALID);
}
export const CONFIG = {
  PORT: Number(process.env.PORT),
  MONGO_URI: <string>process.env.MONGO_URI,
  JWT_SECRET: <string>process.env.JWT_SECRET,
};
