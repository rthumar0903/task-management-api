import { registerAs } from '@nestjs/config';
import { AppConfig } from './app-config.type';
import validateConfig from '../utils/validate-config';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export enum Environment {
  Local = 'local',

  Dev = 'dev',
}

class EnvironmentVariablesValidator {
  @IsInt()
  @IsOptional()
  PORT: number;

  @IsString()
  @IsOptional()
  OPENAI_API_KEY: string;

  @IsString()
  @IsOptional()
  JWT_SECRET: string;

  @IsString()
  @IsOptional()
  JWT_EXPIRES_IN: string;
}

export default registerAs<AppConfig>('app', () => {
  validateConfig(process.env, EnvironmentVariablesValidator);

  return {
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
    openaiApiKey: process.env.OPENAI_API_KEY ?? '',
    jwtSecret: process.env.JWT_SECRET ?? 'default-secret-change-in-production',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  };
});
