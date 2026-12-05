import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function databaseConfig(config: ConfigService): TypeOrmModuleOptions {
  const port = config.getOrThrow<string>('DB_PORT');
  if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
    throw new Error('DB_PORT must be an integer between 1 and 65535');
  }
  const allowPublicKeyRetrieval = config.get<string>('DB_ALLOW_PUBLIC_KEY_RETRIEVAL');
  if (allowPublicKeyRetrieval !== undefined && !['true', 'false'].includes(allowPublicKeyRetrieval)) {
    throw new Error('DB_ALLOW_PUBLIC_KEY_RETRIEVAL must be true or false');
  }

  return {
    type: 'mysql',
    host: config.getOrThrow<string>('DB_HOST'),
    port: Number(port),
    username: config.getOrThrow<string>('DB_USERNAME'),
    password: config.getOrThrow<string>('DB_PASSWORD'),
    database: config.getOrThrow<string>('DB_DATABASE'),
    autoLoadEntities: true,
    synchronize: false,
    extra: { allowPublicKeyRetrieval: allowPublicKeyRetrieval === 'true' },
  };
}
