import { Module } from '@nestjs/common/decorators';
import {
  FindDoctorScheduling,
  FindPatientScheduling,
} from '@app/use-cases/find-scheduling';
import { CreateScheduling } from '@app/use-cases/create-scheduling';
import { DatabaseModule } from '../database/database.module';
import { SchedulingController } from './controller/scheduling.controller';
import { FindDateScheduling } from '@app/use-cases/find-date-scheduling';

@Module({
  imports: [DatabaseModule],
  controllers: [SchedulingController],
  providers: [
    FindDoctorScheduling,
    FindPatientScheduling,
    CreateScheduling,
    FindDateScheduling,
  ],
})
export class HttpModule {}
