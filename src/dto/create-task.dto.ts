import { IsDate, IsNotEmpty, IsString, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({ description: 'Task title', example: 'Complete project documentation' })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({ description: 'Task description', example: 'Write comprehensive documentation for the API' })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({ description: 'Task priority', example: 'high' })
  @IsNotEmpty()
  @IsString()
  priority: string;

  @ApiProperty({ description: 'Task due date', example: '2026-12-31T23:59:59.000Z' })
  @IsNotEmpty()
  @IsDate()
  dueDate: Date;

  @ApiProperty({ description: 'Task status', example: 'pending' })
  @IsNotEmpty()
  @IsString()
  status: string;

  @ApiProperty({ description: 'Task tags', example: ['backend', 'documentation'], type: [String] })
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @ApiProperty({ description: 'Task comments', example: ['Started working on this'], type: [String] })
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  comments: string[];
}
