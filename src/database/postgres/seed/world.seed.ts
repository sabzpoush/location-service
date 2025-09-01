// src/scripts/seed-runner-optimized.ts
import { DataSource } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import * as readline from 'readline';
import { config } from 'dotenv';
config();
const {
  POSTGRESQL_HOST,
  POSTGRESQL_PORT,
  POSTGRESQL_USERNAME,
  POSTGRESQL_PASSWORD,
  POSTGRESQL_DATABASE,
} = process.env;

async function runSeed() {
  const dataSource = new DataSource({
    type: 'postgres',
    username: POSTGRESQL_USERNAME,
    password: POSTGRESQL_PASSWORD,
    database: POSTGRESQL_DATABASE,
    port: Number(POSTGRESQL_PORT),
    host: POSTGRESQL_HOST,
  });

  try {
    await dataSource.initialize();
    
    // Get queryRunner for better transaction control
    const queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    
    try {
      await queryRunner.startTransaction();
      
      // Clear database first
      console.log('Clearing existing tables...');
      await clearDatabase(queryRunner);
      console.log('✓ Database cleared');
      
      // Then seed with SQL files
      const seedDir = path.join(process.cwd(), 'seeder');
      const files = ['world.sql'];

      for (const file of files) {
        console.log(`Seeding ${file}...`);
        await processLargeSqlFile(queryRunner, path.join(seedDir, file));
        console.log(`✓ ${file} seeded`);
      }
      
      await queryRunner.commitTransaction();
      console.log('Database seeded successfully!');
      
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }

  } catch (error) {
    console.error('Seeder error:', error);
  } finally {
    await dataSource.destroy();
  }
}

async function clearDatabase(queryRunner: any) {
  // Drop tables in correct order (child tables first to avoid constraint issues)
  await queryRunner.query('DROP TABLE IF EXISTS cities CASCADE');
  await queryRunner.query('DROP TABLE IF EXISTS states CASCADE');
  await queryRunner.query('DROP TABLE IF EXISTS countries CASCADE');
  await queryRunner.query('DROP TABLE IF EXISTS subregions CASCADE');
  await queryRunner.query('DROP TABLE IF EXISTS regions CASCADE');
}

async function processLargeSqlFile(queryRunner: any, filePath: string) {
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });

  let currentQuery = '';

  for await (const line of rl) {
    const trimmedLine = line.trim();

    // Skip comments and empty lines
    if (trimmedLine.startsWith('--') || trimmedLine === '') {
      continue;
    }

    currentQuery += line + '\n';

    // Execute when we have a complete query
    if (trimmedLine.endsWith(';')) {
      try {
        await queryRunner.query(currentQuery);
      } catch (error) {
        console.warn('Query error:', error.message);
        // Continue with next query even if one fails
      }
      currentQuery = '';
    }
  }
}

runSeed();