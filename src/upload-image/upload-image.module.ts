import { Module } from '@nestjs/common';
import { UploadImageService } from './upload-image.service';
import { UploadImagePovider } from './upload-image';

@Module({
  providers: [UploadImageService, UploadImagePovider],
  exports: [UploadImageService, UploadImagePovider],
})
export class UploadImageModule {}
