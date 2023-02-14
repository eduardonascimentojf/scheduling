import { Scheduling } from '../entities/scheduling';

export abstract class SchedulingRepository {
  abstract create(scheduling: Scheduling): Promise<void>;
  abstract findManyDoctor(_doctorId: string): Promise<Scheduling[]>;
  abstract findManyPatient(patientId: string): Promise<Scheduling[]>;
  abstract findManyDate(_date: Date): Promise<Scheduling[]>;
}
