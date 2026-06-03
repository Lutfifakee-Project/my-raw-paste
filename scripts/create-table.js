import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env.local secara manual
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const databaseUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('❌ POSTGRES_URL atau DATABASE_URL tidak ditemukan di .env.local');
  console.error('Isi file .env.local:');
  console.error(require('fs').readFileSync(path.resolve(__dirname, '../.env.local'), 'utf8'));
  process.exit(1);
}

console.log('✅ Database URL ditemukan, mencoba koneksi...');

const sql = neon(databaseUrl);

async function createTable() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS pastes (
        id TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;
    console.log('✅ Tabel "pastes" berhasil dibuat!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Gagal membuat tabel:', error);
    process.exit(1);
  }
}

createTable();
