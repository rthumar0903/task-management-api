import { ApiProperty } from '@nestjs/swagger';

export class TaskResponseDto {
  @ApiProperty({ description: 'Task ID', example: 1 })
  id: number;

  @ApiProperty({
    description: 'User ID the task is assigned to (if any)',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  assignedToUserId?: string | null;

  @ApiProperty({
    description: 'Task title',
    example: 'Complete project documentation',
  })
  title: string;

  @ApiProperty({
    description: 'Task description',
    example: 'Write comprehensive documentation for the API',
  })
  description: string;

  @ApiProperty({ description: 'Task priority', example: 'high' })
  priority: string;

  @ApiProperty({
    description: 'Task due date',
    example: '2026-12-31T23:59:59.000Z',
  })
  dueDate: Date;

  @ApiProperty({ description: 'Task status', example: 'pending' })
  status: string;

  @ApiProperty({
    description: 'Task tags',
    example: ['backend', 'documentation'],
    type: [String],
  })
  tags: string[];

  @ApiProperty({
    description: 'Task comments',
    example: ['Started working on this'],
    type: [String],
  })
  comments: string[];

  @ApiProperty({
    description: 'Creation timestamp',
    example: '2026-02-08T10:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Last update timestamp',
    example: '2026-02-08T10:00:00.000Z',
  })
  updatedAt: Date;
}
