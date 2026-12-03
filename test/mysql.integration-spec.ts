import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module.js';

describe('MySQL integration', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
  }, 30000);

  it('connects to MySQL and serves HTTP requests', async () => {
    const result: unknown = await app.get(DataSource).query('SELECT 1 AS value');
    expect(result).toEqual([{ value: 1 }]);
    await request(app.getHttpServer()).get('/').expect(200).expect('Hello World!');
  });

  afterAll(async () => {
    if (app) await app.close();
  });
});
