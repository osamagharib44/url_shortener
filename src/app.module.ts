import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import { SequelizeModule } from '@nestjs/sequelize';
import { ShortenerModule } from './shortener/shortener.module';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis, { Keyv } from '@keyv/redis';
import redisConfig from './config/redis.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      load: [appConfig, databaseConfig, redisConfig],
    }),

    CacheModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      isGlobal: true,
      useFactory: (configService: ConfigService) => {
        const redisConfig = configService.get("redis")
        const redisUri = `redis://${redisConfig.password}@${redisConfig.host}:${redisConfig.port}`;
        return {
          ttl: 6000, 
          stores: [
            new Keyv({
              store: new KeyvRedis(redisUri),
            }),
          ],
        };
      }
    }),

    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbConfig = configService.get("database")
        return {
          dialect: dbConfig.dialect,
          host: dbConfig.host,
          port: dbConfig.port,
          username: dbConfig.username,
          password: dbConfig.password,
          database: dbConfig.name,
          autoLoadModels: true,
          synchronize: true,
          logging: false,
        }
      }
    }),
    ShortenerModule
  ],
})
export class AppModule {}
