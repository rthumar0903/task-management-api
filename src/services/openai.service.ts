import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { TaskDomain } from 'src/domain/task.domain';

@Injectable()
export class OpenAIService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    this.openai = new OpenAI({
      apiKey: apiKey,
    });
  }

  async suggestPriorityTask(tasks: TaskDomain[]): Promise<TaskDomain | null> {
    if (!tasks || tasks.length === 0) {
      return null;
    }

    // Format tasks for OpenAI
    const tasksFormatted = tasks
      .map((task, index) => {
        return `Task ${index + 1}:
- ID: ${task.id}
- Title: ${task.title}
- Description: ${task.description}
- Priority: ${task.priority}
- Due Date: ${task.dueDate}
- Status: ${task.status}`;
      })
      .join('\n\n');

    const prompt = `You are a task management assistant. Based on the following tasks, determine which ONE task should be prioritized.

Consider these rules:
1. First, prioritize by priority level (highest > medium > low)
2. If multiple tasks have the same priority, prioritize by due date (earliest first)
3. Only consider tasks that are not yet completed

Tasks:
${tasksFormatted}

Return ONLY the Task ID number (just the number) of the task that should be prioritized. Do not include any other text or explanation.`;

    try {
      const completion = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a task prioritization assistant. You only respond with task ID numbers.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 10,
      });

      const suggestedTaskId = completion.choices[0]?.message?.content?.trim();

      if (!suggestedTaskId) {
        return null;
      }

      // Find and return the suggested task
      const taskId = parseInt(suggestedTaskId, 10);
      const suggestedTask = tasks.find((task) => task.id === taskId);

      return suggestedTask || null;
    } catch (error) {
      console.error('Error calling OpenAI API:', error);
      throw new Error('Failed to get task suggestion from OpenAI');
    }
  }
}
