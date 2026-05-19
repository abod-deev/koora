import cron from 'node-cron';
import { FootballSyncService } from '../services/football.service.js';

export function initializeCronJobs() {
  console.log('[Cron] Initializing jobs...');

  // Every 1 minute: Sync LIVE matches
  cron.schedule('* * * * *', async () => {
    try {
      await FootballSyncService.syncMatches('live');
    } catch (error) {
      console.error('[Cron] Error syncing live matches:', error);
    }
  });

  // Every 1 hour: Sync UPCOMING matches
  cron.schedule('0 * * * *', async () => {
    try {
      await FootballSyncService.syncMatches('upcoming');
    } catch (error) {
      console.error('[Cron] Error syncing upcoming matches:', error);
    }
  });
  
  // Every 4 hours: Sync FINISHED matches (less frequent)
  cron.schedule('0 */4 * * *', async () => {
    try {
      await FootballSyncService.syncMatches('finished');
    } catch (error) {
      console.error('[Cron] Error syncing finished matches:', error);
    }
  });

  // Run initial sync immediately on startup
  setTimeout(() => {
    FootballSyncService.syncMatches('upcoming');
    FootballSyncService.syncMatches('live');
    FootballSyncService.syncMatches('finished');
  }, 2000);
}
