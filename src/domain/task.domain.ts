export class TaskDomain {
  id: number;
  tenantId: string;
  userId: string;
  assignedToUserId?: string | null;

  title: string;

  description: string;

  priority: string;

  dueDate: Date;

  status: string;

  tags: string[];

  comments: string[];

  createdAt: Date;

  updatedAt: Date;
}
