import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { join } from 'path';
import { cwd } from 'process';
import * as ffmpegFluent from 'fluent-ffmpeg';

@Processor('thumbnail-generation')
export class ThumnailGenerationProcess extends WorkerHost {
  async process(job: Job) {
    const { videoPath, videoId } = job.data;

    console.log(`영상 트랜스 코딩중 ... ID: ${videoId}`);
    const outputDirectory = join(cwd(), 'public', 'thumnail');

    ffmpegFluent(videoPath)
      .screenShot({
        count: 1,
        filename: `${videoId}.png`,
        folder: outputDirectory,
        size: '320x240',
      })
      .on('end', () => {
        console.log(`썸네일 생성완료`);
      })
      .on('error', () => {
        console.log(`썸네일 생성 실패`);
      });
    return 0;
  }
}
