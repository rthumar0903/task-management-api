export class UserDomain {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  password?: string;
  createdAt: Date;
  updatedAt: Date;
}
