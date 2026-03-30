// Task: Refresh station data
// Calls stationService.refreshStations()
const { refreshStations } = require('../../services/stationService');
const logger = require('../../utils/logger');

module.exports = async function refreshStationsTask() {
  logger.info('Starting refreshStations task');
  // TODO: Call service logic to refresh stations
  await refreshStations && refreshStations();
  logger.info('Finished refreshStations task');
};
// Add future logic for refreshing station data here
