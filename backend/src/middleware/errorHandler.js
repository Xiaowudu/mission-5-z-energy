import { error } from "../../../../z-energy-app/backend/src/utils/apiResponse.js";
import logger from "../../../../z-energy-app/backend/src/utils/logger.js";

const errorHandler = (err, req, res, next) => {
  logger.error(err.message);

  return error(res, err.message || "Server Error", err.status || 500);
};

export default errorHandler;
