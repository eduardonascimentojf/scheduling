import { Injectable } from '@nestjs/common';
import { Scheduling } from '@app/entities/scheduling';
import { SchedulingRepository } from '../repositories/scheduling-repository';
import {
  FindDoctorSchedulingBody,
  FindPatientSchedulingBody,
} from '@infra/http/dtos/scheduling-body';

@Injectable()
export class FindDoctorScheduling {
  constructor(private schedulingRepository: SchedulingRepository) {}

  async execute(request: FindDoctorSchedulingBody): Promise<Scheduling[]> {
    const { doctorId } = request;

    const scheduling = await this.schedulingRepository.findManyDoctor(doctorId);

    return scheduling;
  }
}
@Injectable()
export class FindPatientScheduling {
  constructor(private schedulingRepository: SchedulingRepository) {}

  async execute(request: FindPatientSchedulingBody): Promise<Scheduling[]> {
    const { patientId } = request;

    const scheduling = await this.schedulingRepository.findManyPatient(
      patientId,
    );

    return scheduling;
  }
}
