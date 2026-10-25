import { config } from 'dotenv';
import path from 'path';
config({ path: path.join(__dirname, '.env.local') });

import { defineConfig as ormConfig, prisma7Schema } from '@prisma/orm-postgres/config';
import { PrismaNextConfig } from '@prisma/orm-framework/config/config-types';

export default definePrismaConfig({
  orm: ormConfig({
    contract: prisma7Schema('./prisma/schema.prisma'),
    output: './prisma',
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});

function definePrismaConfig(arg0: { orm: PrismaNextConfig<"sql", "postgres", unknown>; }) {
  throw new Error('Function not implemented.');
}
