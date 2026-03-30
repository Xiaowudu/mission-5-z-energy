// Task: Cleanup old/stale data
// Calls stationService.cleanupOldData()

import { cleanupOldData } from "../../services/stationService.js";
import logger from "../../utils/logger.js";

export default async function cleanupOldDataTask() {
  logger.info("Starting cleanupOldData task");

  if (cleanupOldData) {
    await cleanupOldData();
  }

  logger.info("Finished cleanupOldData task");
}
