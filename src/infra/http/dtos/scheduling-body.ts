import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateSchedulingBody {
  @IsNotEmpty()
  @IsUUID()
  patientId: string;

  @IsNotEmpty()
  @IsUUID()
  doctorId: string;

  @IsNotEmpty()
  date: Date;

  @IsNotEmpty()
  texto: string;
}

export class FindDoctorSchedulingBody {
  @IsNotEmpty()
  @IsUUID()
  doctorId: string;
}
export class FindPatientSchedulingBody {
  @IsNotEmpty()
  @IsUUID()
  patientId: string;
}
export class FindDateSchedulingBody {
  @IsNotEmpty()
  @IsUUID()
  date: Date;
}
