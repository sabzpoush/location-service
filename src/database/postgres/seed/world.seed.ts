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
    
    const seedDir = path.join(process.cwd(), 'seeder');
    const files = ['world.sql'];
    
    for (const file of files) {
      console.log(`Seeding ${file}...`);
      await processLargeSqlFile(dataSource, path.join(seedDir, file));
      console.log(`✓ ${file} seeded`);
    }
    
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Seeder error:', error);
  } finally {
    await dataSource.destroy();
  }
}

async function processLargeSqlFile(dataSource: DataSource, filePath: string) {
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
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
        await dataSource.query(currentQuery);
      } catch (error) {
        console.warn('Query error:', error.message);
      }
      currentQuery = '';
    }
  }
}

runSeed();