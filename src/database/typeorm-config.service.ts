import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { AllConfigType } from '../config/config.type';
import { Environment } from 'src/config/app.config';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  private readonly logger = new Logger(TypeOrmConfigService.name);

  constructor(private configService: ConfigService<AllConfigType>) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const nodeEnv = this.configService.get<Environment>('app.environment', {
      infer: true,
    });
    const maxConnections =
      this.configService.get('database.maxConnections', { infer: true }) || 100;
    const isProduction = nodeEnv === 'production' || nodeEnv === 'prod';

    // Log configuration (without sensitive data)
    this.logger.log('Database connection pool configuration:', {
      maxConnections,
      minConnections: 2,
      environment: nodeEnv,
      sslEnabled: this.configService.get('database.sslEnabled', {
        infer: true,
      }),
    });

    console.log(
      'db sync',
      this.configService.get('database.synchronize', {
        infer: true,
      }),
    );
    return {
      type: this.configService.get('database.type', { infer: true }),
      url: this.configService.get('database.url', { infer: true }),
      host: this.configService.get('database.host', { infer: true }),
      port: this.configService.get('database.port', { infer: true }),
      username: this.configService.get('database.username', { infer: true }),
      password: this.configService.get('database.password', { infer: true }),
      database: this.configService.get('database.name', { infer: true }),
      synchronize: this.configService.get('database.synchronize', {
        infer: true,
      }),
      dropSchema: false,
      keepConnectionAlive: true,
      logging: false,
      // this.configService.get('app.nodeEnv', { infer: true }) !== 'production',
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
      cli: {
        entitiesDir: 'src',

        subscribersDir: 'subscriber',
      },
      extra: {
        // based on https://node-postgres.com/apis/pool
        // Connection pool configuration to prevent exhaustion
        max: maxConnections, // Use configurable max connections
        min: Math.min(5, Math.floor(maxConnections * 0.1)), // 10% of max, min 5
        idleTimeoutMillis: 30000, // Close idle connections after 30s
        connectionTimeoutMillis: 10000, // Fail fast if can't get connection in 10s
        statement_timeout: 30000, // Kill queries running longer than 30s
        query_timeout: 30000, // Query timeout
        // Connection health check
        allowExitOnIdle: false, // Keep pool alive even when idle
        application_name: 'transport_app_api', // Identify app in pg_stat_activity
        ssl: this.configService.get('database.sslEnabled', { infer: true })
          ? {
              rejectUnauthorized: this.configService.get(
                'database.rejectUnauthorized',
                { infer: true },
              ),
              ca:
                this.configService.get('database.ca', { infer: true }) ??
                undefined,
              key:
                this.configService.get('database.key', { infer: true }) ??
                undefined,
              cert:
                this.configService.get('database.cert', { infer: true }) ??
                undefined,
            }
          : undefined,
      },
      // Add connection retry configuration
      retryAttempts: 3,
      retryDelay: 3000,
      // Log slow queries to identify performance issues (only in non-production)
      maxQueryExecutionTime: isProduction ? 5000 : 10000, // 5s in prod, 10s in dev
      // Security: Disable logging in production to prevent sensitive data exposure
    } as TypeOrmModuleOptions;
  }
}
