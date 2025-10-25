import { InjectQueue } from '@nestjs/bullmq';
import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Queue } from 'bullmq';

@Controller('common')
@ApiBearerAuth()
export class CommonController {
  constructor(
    @InjectQueue('thumbnail-generation')
    private readonly thumnailQueue: Queue,
  ) {}

  @Post('video')
  @UseInterceptors(
    FileInterceptor('video', {
      limits: {
        fileSize: 20000000,
      },
      fileFilter(req, file, callback) {
        console.log(file);
        if (file.mimetype !== 'video/mp4') {
          return callback(
            new BadRequestException('MP4 타입만 가능합니다!'),
            false,
          );
        }

        return callback(null, true);
      },
    }),
  )
  async createVideo(@UploadedFile() movie: Express.Multer.File) {
    if (!movie) {
      throw new BadRequestException('비디오 파일이 업로드되지 않았습니다.');
    }

    await this.thumnailQueue.add('thumbnail', {
      videoId: movie.filename, // fieldname 대신 filename 사용
      videoPath: movie.path,
    });

    return {
      fileName: movie.filename,
    };
  }
}
