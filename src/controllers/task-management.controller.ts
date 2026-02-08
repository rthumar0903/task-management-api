import {
  Body,
  Controller,
  Get,
  Inject,
  Post,
  Put,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CreateTaskDto } from 'src/dto/create-task.dto';
import { UpdateTaskDto } from 'src/dto/update-task.dto';
import { AssignTaskDto } from 'src/dto/assign-task.dto';
import { PaginationQueryDto } from 'src/dto/pagination-query.dto';
import {
  PaginatedTasksResponseDto,
  PaginatedMetaDto,
} from 'src/dto/paginated-response.dto';
import { TaskService } from 'src/services/task.service';
import { DtoDomainMapper } from './mapper/dto-domain.mapper';
import { TaskResponseDto } from 'src/dto/task-response.dto';
import { TaskDomain } from 'src/domain/task.domain';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/current-user.decorator';
import type { JwtPayload } from 'src/auth/jwt.strategy';

@ApiTags('tasks')
@Controller('tasks')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TaskManagementController {
  constructor(
    @Inject(TaskService)
    private readonly taskService: TaskService,
    private readonly dtoDomainMapper: DtoDomainMapper,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @ApiBody({ type: CreateTaskDto })
  @ApiResponse({
    status: 201,
    description: 'Task successfully created',
    type: CreateTaskDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async createTask(
    @Body() body: CreateTaskDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<TaskResponseDto> {
    const taskDomain = this.dtoDomainMapper.dtoToDomain(body) as TaskDomain;
    const task = await this.taskService.createTask(
      taskDomain,
      user.tenantId,
      user.sub,
    );
    return this.dtoDomainMapper.domainToDto(task);
  }

  @Get()
  @ApiOperation({
    summary: 'Get tasks assigned to the logged-in user (paginated)',
  })
  @ApiResponse({
    status: 200,
    description: 'Return paginated tasks assigned to the current user',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getTasks(
    @CurrentUser() user: JwtPayload,
    @Query() query: PaginationQueryDto,
  ): Promise<PaginatedTasksResponseDto<TaskResponseDto>> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const {
      data,
      total,
      page: currentPage,
      limit: limitUsed,
    } = await this.taskService.getTasksAssignedToMePaginated(
      user.tenantId,
      user.sub,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limitUsed);
    return {
      data: data.map((task) => this.dtoDomainMapper.domainToDto(task)),
      meta: {
        total,
        page: currentPage,
        limit: limitUsed,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
      },
    };
  }

  @Get('suggest/priority')
  @ApiOperation({ summary: 'Get AI-suggested priority task' })
  @ApiResponse({
    status: 200,
    description: 'Return the suggested priority task based on AI analysis',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'No active tasks found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async suggestPriorityTask(
    @CurrentUser() user: JwtPayload,
  ): Promise<TaskResponseDto> {
    const task = await this.taskService.suggestPriorityTask(user.tenantId);
    return this.dtoDomainMapper.domainToDto(task);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get task by ID' })
  @ApiParam({
    name: 'id',
    description: 'Task ID',
    example: '1',
  })
  @ApiResponse({
    status: 200,
    description: 'Return task by ID',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getTaskById(
    @Param('id') id: string,
    @CurrentUser() user: JwtPayload,
  ): Promise<TaskResponseDto> {
    const task = await this.taskService.getTaskById(Number(id), user.tenantId);
    return this.dtoDomainMapper.domainToDto(task);
  }

  @Put(':id/assign')
  @ApiOperation({ summary: 'Assign task to a tenant user' })
  @ApiParam({
    name: 'id',
    description: 'Task ID',
    example: '1',
  })
  @ApiBody({ type: AssignTaskDto })
  @ApiResponse({
    status: 200,
    description: 'Task successfully assigned',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 400, description: 'Assignee not in tenant' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async assignTask(
    @Param('id') id: string,
    @Body() body: AssignTaskDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<TaskResponseDto> {
    const task = await this.taskService.assignTask(
      Number(id),
      user.tenantId,
      body.userId,
    );
    return this.dtoDomainMapper.domainToDto(task);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update task by ID' })
  @ApiParam({
    name: 'id',
    description: 'Task ID',
    example: '1',
  })
  @ApiBody({ type: UpdateTaskDto })
  @ApiResponse({
    status: 200,
    description: 'Task successfully updated',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async updateTask(
    @Param('id') id: string,
    @Body() body: UpdateTaskDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<TaskResponseDto> {
    const taskDomain = this.dtoDomainMapper.dtoToDomain(body);
    const updatedTask = await this.taskService.updateTask(
      Number(id),
      user.tenantId,
      taskDomain,
    );
    return this.dtoDomainMapper.domainToDto(updatedTask);
  }
}
