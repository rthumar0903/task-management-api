import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { RegisterTenantDto } from 'src/dto/register-tenant.dto';
import { TenantResponseDto } from 'src/dto/tenant-response.dto';
import { TenantService } from 'src/services/tenant.service';
import { TenantDtoDomainMapper } from './mapper/tenant-dto-domain.mapper';

@ApiTags('tenants')
@Controller('tenants')
export class TenantController {
  constructor(
    @Inject(TenantService)
    private readonly tenantService: TenantService,
    private readonly mapper: TenantDtoDomainMapper,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new tenant' })
  @ApiBody({ type: RegisterTenantDto })
  @ApiResponse({
    status: 201,
    description: 'Tenant successfully registered',
    type: TenantResponseDto,
  })
  @ApiResponse({ status: 409, description: 'Tenant identifier already exists' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async register(@Body() body: RegisterTenantDto): Promise<TenantResponseDto> {
    const tenant = await this.tenantService.register(
      body.name,
      body.identifier,
    );
    return this.mapper.domainToResponseDto(tenant);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get tenant by ID' })
  @ApiParam({ name: 'id', description: 'Tenant ID (UUID)', example: 'uuid' })
  @ApiResponse({
    status: 200,
    description: 'Return tenant details',
    type: TenantResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Tenant not found' })
  async getTenantById(@Param('id') id: string): Promise<TenantResponseDto> {
    const tenant = await this.tenantService.getTenantById(id);
    return this.mapper.domainToResponseDto(tenant);
  }
}
