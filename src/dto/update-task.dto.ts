import { IsDate, IsOptional, IsString, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskDto {
  @ApiProperty({ description: 'Task title', example: 'Complete project documentation', required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ description: 'Task description', example: 'Write comprehensive documentation for the API', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Task priority', example: 'high', required: false })
  @IsOptional()
  @IsString()
  priority?: string;

  @ApiProperty({ description: 'Task due date', example: '2026-12-31T23:59:59.000Z', required: false })
  @IsOptional()
  @IsDate()
  dueDate?: Date;

  @ApiProperty({ description: 'Task status', example: 'in-progress', required: false })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiProperty({ description: 'Task tags', example: ['backend', 'documentation'], type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiProperty({ description: 'Task comments', example: ['Started working on this'], type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  comments?: string[];
}
