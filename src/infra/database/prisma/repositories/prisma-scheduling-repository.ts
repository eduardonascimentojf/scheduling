import { Injectable } from '@nestjs/common';
import { Scheduling } from '@app/entities/scheduling';
import { SchedulingRepository } from '@app/repositories/scheduling-repository';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PrismaSchedulingRepository implements SchedulingRepository {
  constructor(private prismaService: PrismaService) {}
  async create(scheduling: Scheduling): Promise<void> {
    await this.prismaService.scheduling.create({
      data: {
        id: scheduling.id,
        texto: scheduling.texto,
        doctorId: scheduling.doctorId,
        patientId: scheduling.patientId,
        date: scheduling.date,
      },
    });
  }
  async findManyDoctor(_doctorId: string): Promise<Scheduling[]> {
    const scheduling: any = await this.prismaService.scheduling.findMany({
      where: {
        doctorId: _doctorId,
      },
    });
    return scheduling;
  }
  async findManyPatient(_patientId: string): Promise<Scheduling[]> {
    const scheduling: any = await this.prismaService.scheduling.findMany({
      where: {
        patientId: _patientId,
      },
    });
    return scheduling;
  }

  async findManyDate(_date: Date): Promise<Scheduling[]> {
    const scheduling: any = await this.prismaService.scheduling.findMany({
      where: {
        date: _date,
      },
    });
    return scheduling;
  }
}
