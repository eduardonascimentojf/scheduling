import { Injectable } from '@nestjs/common';
import { Scheduling } from '@app/entities/scheduling';
import { SchedulingRepository } from '../repositories/scheduling-repository';
import { FindDateSchedulingBody } from '@infra/http/dtos/scheduling-body';

@Injectable()
export class FindDateScheduling {
  constructor(private schedulingRepository: SchedulingRepository) {}

  async execute(request: FindDateSchedulingBody): Promise<Scheduling[]> {
    const { date } = request;

    const scheduling = await this.schedulingRepository.findManyDate(date);

    return scheduling;
  }
}
