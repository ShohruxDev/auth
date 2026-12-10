import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { ConditionalModule, ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { StudentsModule } from './modules/students/students.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
    PrismaModule,
    AuthModule,
    StudentsModule
  ],
})
export class AppModule {}
