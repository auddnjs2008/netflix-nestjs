import { Module } from '@nestjs/common';
import { ThumnailGenerationProcess } from './thumbnail-generation.worker';

@Module({
  providers: [ThumnailGenerationProcess],
})
export class WorkerModule {}
