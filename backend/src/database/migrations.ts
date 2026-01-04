import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export class MigrationUtils {
  /**
   * Run pending migrations
   */
  static async runMigrations(): Promise<void> {
    try {
      const { stdout, stderr } = await execAsync('npx prisma migrate deploy');
      if (stderr) {
        console.warn('Migration warnings:', stderr);
      }
      console.log('Migrations completed:', stdout);
    } catch (error) {
      console.error('Migration failed:', error);
      throw error;
    }
  }

  /**
   * Generate Prisma client
   */
  static async generateClient(): Promise<void> {
    try {
      const { stdout } = await execAsync('npx prisma generate');
      console.log('Prisma client generated:', stdout);
    } catch (error) {
      console.error('Client generation failed:', error);
      throw error;
    }
  }

  /**
   * Reset database (development only)
   */
  static async resetDatabase(): Promise<void> {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Cannot reset database in production');
    }
    try {
      const { stdout } = await execAsync('npx prisma migrate reset --force');
      console.log('Database reset:', stdout);
    } catch (error) {
      console.error('Database reset failed:', error);
      throw error;
    }
  }
}
