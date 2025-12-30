// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    // This connects to the database
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite', // This file will be created automatically
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // Auto-load all tables
      synchronize: true, // Auto-update database schema (Good for dev, bad for production)
    }),
    TasksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}