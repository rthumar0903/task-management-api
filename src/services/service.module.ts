import { RepositoryModule } from 'src/repositories/repository.module';
import { TaskService } from './task.service';
import { Module } from '@nestjs/common';
import { OpenAIService } from './openai.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TenantService } from './tenant.service';
import { UserService } from './user.service';
import { AllConfigType } from 'src/config/config.type';

@Module({
  imports: [
    RepositoryModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<AllConfigType>) => ({
        secret: configService.get('app.jwtSecret', { infer: true }),
        signOptions: {
          expiresIn: configService.get('app.jwtExpiresIn', { infer: true }),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [TaskService, OpenAIService, TenantService, UserService],
  exports: [TaskService, TenantService, UserService],
})
export class ServiceModule {}
