import { ResponseUtils } from './response.utils';
import { createHmac } from 'node:crypto';
import { SERVER, CONSTANT } from '../common/constants';
import nodemailer from 'nodemailer';
class Utils {
  public response: ResponseUtils;
  constructor() {
    this.response = new ResponseUtils();
  }
  /**
   * @description Decode Base 64 String
   * @param {string} token
   * @returns
   */
  decodeBase64String(token: string) {
    const credentials = Buffer.from(token, 'base64').toString('ascii');
    return credentials.split(':');
  }

  /** generates hashed data string
   * @param data
   * @param salt
   */
  hashData(data: string, salt = CONSTANT.PASSWORD_HASH_SALT) {
    return createHmac('sha256', salt).update(data).digest('hex');
  }

  sendMail = async (
    to: string | string[],
    subject: string,
    html: string,
    bcc?: string | string[]
  ) => {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: `Journey App <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
        ...(bcc && { bcc }),
      };

      const info = await transporter.sendMail(mailOptions);
      return info;

    } catch (err) {
      console.log("sendEmail err", err);
      throw err;
    }
  };

  /**
    * @description This method is used to generate a random numeric string of given length
    * @returns {string} random numeric string
    */
  randomNumericString(length: number): string {
    const minValue = Number('1'.padEnd(length, '0'));
    const maxValue = Number('9'.padEnd(length, '9'));
    const diff = maxValue - minValue;
    return Math.floor(minValue + Math.random() * diff).toString();
  }

  /**
   * @description check validity of OTP (5 min validation)
   * @param time
   * @returns true when expired
   */
  checkOtpExpiry(time: Date): boolean {
    const validTime = time?.getTime() + 5 * 60 * 1000 - 10; // 5 min validation - offset of 10 ms
    if (Date.now() > validTime) {
      return true;
    }
    return false;
  }

  /**
   * @description This method return true if the current environment is local
   * @returns boolean
   */
  isLocalEnv = () => {
    if (typeof process.env.NODE_ENV === 'undefined') {
      process.exit(1);
    }
    return process.env.NODE_ENV === 'local' ? true : false;
  };

  /**
   * @description This method is used to log the data on the console screen in red or green color
   * @param { string } identifier
   * @param { any } value
   * @param { boolean } status
   */
  consolelog = function (identifier: string, value: any, status = false) {
    try {
      const displayColors = SERVER.DISPLAY_COLOUR;
      if (Array.isArray(value)) {
        value.forEach((obj, i) => {
          if (status) {
            console.info(
              displayColors ? '\x1b[31m%s\x1b[0m' : '%s',
              '<--------------' + identifier + '--------------' + i + '-------------->',
              obj,
            );
          } else {
            console.error(
              displayColors ? '\x1b[31m%s\x1b[0m' : '%s',
              '<--------------' + identifier + '--------------' + i + '-------------->',
              obj,
            );
          }
        });
        return;
      } else {
        if (status) {
          console.info(
            displayColors ? '\x1b[31m%s\x1b[0m' : '%s',
            '<--------------' + identifier + '-------------->',
            value,
          );
        } else {
          console.error(
            displayColors ? '\x1b[31m%s\x1b[0m' : '%s',
            '<--------------' + identifier + '-------------->',
            value,
          );
        }
        return;
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };
}

export const utils = new Utils();
