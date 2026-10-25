import { config } from 'dotenv';
import path from 'path';
config({ path: path.join(__dirname, '.env.local') });

import { definePrismaConfig } from 'prisma/config';
import { defineConfig as ormConfig, prisma7Schema } from '@prisma/orm-postgres/config';

export default definePrismaConfig({
  orm: ormConfig({
    contract: prisma7Schema('./prisma/schema.prisma'),
    output: './prisma',
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});