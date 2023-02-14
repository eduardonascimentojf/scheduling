import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  CreateSchedulingBody,
  FindDoctorSchedulingBody,
  FindPatientSchedulingBody,
} from '../dtos/scheduling-body';
import { CreateScheduling } from '@app/use-cases/create-scheduling';

import { FindDateScheduling } from '@app/use-cases/find-date-scheduling';
import { validatorDate } from '@helpers/validatorDate';
import {
  FindDoctorScheduling,
  FindPatientScheduling,
} from '@app/use-cases/find-scheduling';
@Controller('Scheduling')
export class SchedulingController {
  constructor(
    private createScheduling: CreateScheduling,
    private findPatientScheduling: FindPatientScheduling,
    private findDoctorScheduling: FindDoctorScheduling,
    private findDateScheduling: FindDateScheduling,
  ) {}

  @Post()
  async createAppointments(@Body() body: CreateSchedulingBody) {
    const { doctorId, patientId, texto } = body;
    let { date } = body;
    date = validatorDate(date);
    const isRegistered = await this.findDateScheduling.execute({
      date,
    });
    if (isRegistered.length > 0) {
      console.log('Este paciente já está cadastrado');
    } else {
      const scheduling = await this.createScheduling.execute({
        date,
        doctorId,
        patientId,
        texto,
      });
      return { scheduling };
    }
  }
  @Get('doctor')
  async findDoctorAppointments(@Body() body: FindDoctorSchedulingBody) {
    const { doctorId } = body;

    const schedulingDoctor = await this.findDoctorScheduling.execute({
      doctorId,
    });
    return schedulingDoctor;
  }
  @Get()
  async findPatientAppointments(@Body() body: FindPatientSchedulingBody) {
    const { patientId } = body;

    const schedulingPatient = await this.findPatientScheduling.execute({
      patientId,
    });
    return schedulingPatient;
  }
}
