import { CreateSchedulingBody } from '@infra/http/dtos/scheduling-body';
import { Injectable } from '@nestjs/common';
import { Scheduling } from '../entities/scheduling';
import { SchedulingRepository } from '../repositories/scheduling-repository';

@Injectable()
export class CreateScheduling {
  constructor(private schedulingRepository: SchedulingRepository) {}

  async execute(request: CreateSchedulingBody): Promise<Scheduling> {
    const { date, doctorId, patientId, texto } = request;

    const scheduling = new Scheduling({
      texto,
      date,
      doctorId,
      patientId,
    });

    await this.schedulingRepository.create(scheduling);

    return scheduling;
  }
}
