import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { RegisterUserDto } from 'src/dto/register-user.dto';
import { LoginDto } from 'src/dto/login.dto';
import { UserResponseDto } from 'src/dto/user-response.dto';
import { LoginResponseDto } from 'src/dto/login-response.dto';
import { UserService } from 'src/services/user.service';
import { UserDtoDomainMapper } from './mapper/user-dto-domain.mapper';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(
    @Inject(UserService)
    private readonly userService: UserService,
    private readonly mapper: UserDtoDomainMapper,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user under a tenant' })
  @ApiBody({ type: RegisterUserDto })
  @ApiResponse({
    status: 201,
    description: 'User successfully registered',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Tenant not found' })
  @ApiResponse({ status: 409, description: 'User email already exists in tenant' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async register(@Body() body: RegisterUserDto): Promise<UserResponseDto> {
    const user = await this.userService.register(
      body.tenantId,
      body.name,
      body.email,
      body.password,
    );
    return this.mapper.domainToResponseDto(user);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login and get access token for tenant' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Login successful, returns access token',
    type: LoginResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Invalid email or password' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async login(@Body() body: LoginDto): Promise<LoginResponseDto> {
    const { accessToken, user } = await this.userService.login(
      body.tenantId,
      body.email,
      body.password,
    );
    return {
      accessToken,
      tokenType: 'Bearer',
      user: this.mapper.domainToLoginUser(user),
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User ID (UUID)', example: 'uuid' })
  @ApiResponse({
    status: 200,
    description: 'Return user details',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUserById(@Param('id') id: string): Promise<UserResponseDto> {
    const user = await this.userService.getUserById(id);
    return this.mapper.domainToResponseDto(user);
  }
}
