import { ConfigService } from '@nestjs/config';
import { vi } from 'vitest';
import { databaseConfig } from './database.config.js';

describe('databaseConfig', () => {
  const values = {
    DB_HOST: 'localhost',
    DB_PORT: '3306',
    DB_USERNAME: 'app',
    DB_PASSWORD: 'password',
    DB_DATABASE: 'app',
  };

  it('creates MySQL options without automatic schema changes', () => {
    expect(databaseConfig(new ConfigService(values))).toMatchObject({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'app',
      password: 'password',
      database: 'app',
      autoLoadEntities: true,
      synchronize: false,
    });
  });

  it.each(['0', '65536', '3306x', '3.5', ''])(
    'rejects invalid database port %s',
    (port) => {
      expect(() =>
        databaseConfig(new ConfigService({ ...values, DB_PORT: port })),
      ).toThrow('DB_PORT must be an integer between 1 and 65535');
    },
  );

  it('rejects missing database settings', () => {
    vi.stubEnv('DB_HOST', undefined);
    const { DB_HOST: _host, ...withoutHost } = values;
    try {
      expect(() => databaseConfig(new ConfigService(withoutHost))).toThrow(
        'DB_HOST',
      );
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
