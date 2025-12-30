// src/tasks/tasks.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  findOne(arg0: number) {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  // 1. Create a task
  create(title: string) {
    const task = this.tasksRepository.create({ title });
    return this.tasksRepository.save(task);
  }

  // 2. Get all tasks
  findAll() {
    return this.tasksRepository.find();
  }

  // 3. Update task status (toggle completed)
  async update(id: number, changes: { isCompleted?: boolean; title?: string }) {
    await this.tasksRepository.update(id, changes);
    return this.tasksRepository.findOneBy({ id });
  }

  // 4. Delete a task
  remove(id: number) {
    return this.tasksRepository.delete(id);
  }
}