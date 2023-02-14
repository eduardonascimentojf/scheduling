import { Module } from '@nestjs/common';
import { SchedulingRepository } from '@app/repositories/scheduling-repository';
import { PrismaService } from './prisma/prisma.service';
import { PrismaSchedulingRepository } from './prisma/repositories/prisma-scheduling-repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: SchedulingRepository,
      useClass: PrismaSchedulingRepository,
    },
  ],
  exports: [SchedulingRepository],
})
export class DatabaseModule {}
