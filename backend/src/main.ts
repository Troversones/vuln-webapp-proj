import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { existsSync, unlinkSync } from 'fs';
import { readdirSync } from 'fs';
import { DataSource } from 'typeorm';
import { CommentsEntity } from './comments/comments.entity';
import * as express from 'express';

async function bootstrap() {
  // Reset DB file before Nest/TypeORM initializes (optional environment parameter RESET_AND_SEED)
  if (process.env.RESET_AND_SEED === 'true') {
    try {
      const dbPath = join(process.cwd(), 'database.sqlite');
      if (existsSync(dbPath)) {
        unlinkSync(dbPath);
        console.log('[seed] removed existing database file:', dbPath);
      } else {
        console.log('[seed] no existing DB file to remove');
      }
    } catch (err) {
      console.error('[seed] failed to remove DB file', err);
    }

    // Clear uploads folder
    try {
      const uploadsDir = join(process.cwd(), 'uploads');
      if (existsSync(uploadsDir)) {
        const files = readdirSync(uploadsDir);
        files.forEach(file => {
          unlinkSync(join(uploadsDir, file));
        });
        console.log('[seed] cleared uploads folder');
      }
    } catch (err) {
      console.log('[seed] uploads folder not found or already empty');
    }
  }

  const app = await NestFactory.create(AppModule);

  // allow classic HTML form submissions with URL-encoded body data
  app.use(express.urlencoded({ extended: true }));

  // optional: enable CORS in dev
  if (process.env.NODE_ENV !== 'production') {
    app.enableCors();
  }
  await app.init();

  // After TypeORM is initialized by the AppModule, seed demo comments
  if (process.env.RESET_AND_SEED === 'true') {
    try {
      const dataSource = app.get(DataSource);
      const commentsRepo = dataSource.getRepository(CommentsEntity);
      const seedComments = [
        {
          username: 'alice',
          content: 'Ez egy normal, artalmatlan komment a Stored XSS demo kiindulo allapotahoz.',
        },
        {
          username: 'bob',
          content: 'A kommentek szandekosan tarolasra kerulnek, majd kesobb ujra megjelennek az oldalon.',
        },
        {
          username: 'charlie',
          content: '<strong>Formazott HTML komment</strong> - ez meg nem script, de jol mutatja, hogy HTML tartalom is megjelenhet.',
        },
      ];

      await commentsRepo.save(seedComments as any);

      console.log('[seed] inserted', seedComments.length, 'seed comments');
    } catch (err) {
      console.error('[seed] seeding failed', err);
    }
  }

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`Server listening on port ${port}`);
}
bootstrap();
