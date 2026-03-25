// Automation scheduler using node-cron
const cron = require('node-cron');
const logger = require('../utils/logger');
const updateFuelPricesTask = require('./tasks/updateFuelPrices');
const refreshStationsTask = require('./tasks/refreshStations');
const cleanupOldDataTask = require('./tasks/cleanupOldData');

// Read environment variables
const ENABLE_AUTOMATION = process.env.ENABLE_AUTOMATION === 'true';
const INTERVAL_HOURS = parseInt(process.env.AUTOMATION_INTERVAL_HOURS, 10) || 1;

if (ENABLE_AUTOMATION) {
  logger.info('Automation enabled. Registering scheduled tasks...');

  // Cron expression for every INTERVAL_HOURS
  const cronExpr = `0 */${INTERVAL_HOURS} * * *`;

  // Register updateFuelPrices task
  cron.schedule(cronExpr, async () => {
    logger.info('Cron: updateFuelPrices started');
    await updateFuelPricesTask();
    logger.info('Cron: updateFuelPrices finished');
  });

  // Register refreshStations task
  cron.schedule(cronExpr, async () => {
    logger.info('Cron: refreshStations started');
    await refreshStationsTask();
    logger.info('Cron: refreshStations finished');
  });

  // Register cleanupOldData task
  cron.schedule(cronExpr, async () => {
    logger.info('Cron: cleanupOldData started');
    await cleanupOldDataTask();
    logger.info('Cron: cleanupOldData finished');
  });

  // Add future automation task registrations here
} else {
  logger.info('Automation is disabled. No scheduled tasks will run.');
}

// Comments:
// - Add new tasks in tasks/ and register them here
// - Use cron expressions for flexible scheduling
// - All task logic should call service functions
