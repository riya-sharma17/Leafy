export const SuccessMessage = {
  EN: {
    SUCCESS: 'Success',
    WELCOME_MESSAGE: 'Welcome to server.',
    SIGNED_UP: 'User has been signed up successfully!',
    LOGGED_IN: 'User has been logged in successfully!',
    ACCOUNT_DELETED: 'Account has been deleted successfully!',
  },
} as const;

export const ExceptionMessage = {
  EN: {
    DEFAULT_MESSAGE: 'An unknown error occurred, please try again later.',
    EMAIL_ALREADY_EXIST: 'This email is already registered.',
    VERIFICATION_FAILED: 'Email verification failed. Please try again.',
    EMAIL_NOT_EXISTS: 'The email address does not exist.',
    INVALID_PASSWORD: 'Invalid password. Please try again.',
    LOGIN_FAILED: 'Login failed. Please check your credentials.',
    SOMETHING_WENT_WRONG: 'Something went wrong. Please try again later.',
    USER_NOT_EXISTS: 'User does not exist.',
    USER_ALREADY_EXIST: 'User already exists.',
    CREATOR_NOT_FOUND: 'Creator user not found.',
    ADMIN_NOT_FOUND: 'Admin user not found.',
    AUTH_INVALID_TOKEN: 'Invalid authentication token. Please log in again.',
    AUTH_INVALID_STRATEGY: 'Invalid authentication strategy.',
    OTP_EXPIRED: 'Your OTP has expired. Please request a new one.',
    MISSING_PERMISSION_TOKEN: 'Missing permission token. Please log in again.',
    INTERNAL_SERVER_ERROR: 'Internal server error. Please try again later.',
    TOKENIZATION_ERROR: '',
    INVALID_ROUTE: 'Endpoint is not valid.',
    SESSION_EXPIRED: 'Your session has been expired. Please log in again.',
  },
} as const;
