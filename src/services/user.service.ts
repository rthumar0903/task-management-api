import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { UserDomain } from 'src/domain/user.domain';
import { UserRepository } from 'src/repositories/user.repository';
import { TenantRepository } from 'src/repositories/tenant.repository';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly tenantRepository: TenantRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(
    tenantId: string,
    name: string,
    email: string,
    password: string,
  ): Promise<UserDomain> {
    const tenant = await this.tenantRepository.findById(tenantId);
    if (!tenant) {
      throw new NotFoundException(`Tenant with ID ${tenantId} not found`);
    }
    const existing = await this.userRepository.findByEmailAndTenantId(
      email,
      tenantId,
    );
    if (existing) {
      throw new ConflictException(
        `User with email '${email}' already exists in this tenant`,
      );
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const domain = new UserDomain();
    domain.id = randomUUID();
    domain.tenantId = tenantId;
    domain.name = name;
    domain.email = email;
    domain.password = hashedPassword;
    return this.userRepository.create(domain);
  }

  async getUserById(id: string): Promise<UserDomain> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async login(
    tenantId: string,
    email: string,
    password: string,
  ): Promise<{ accessToken: string; user: UserDomain }> {
    const user = await this.userRepository.findByEmailAndTenantId(
      email,
      tenantId,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password!);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const payload = {
      sub: user.id,
      tenantId: user.tenantId,
      email: user.email,
    };
    const accessToken = this.jwtService.sign(payload);
    return { accessToken, user };
  }
}
