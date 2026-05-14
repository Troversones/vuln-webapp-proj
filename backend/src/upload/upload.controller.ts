import { Controller, Post, Get, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname, join } from 'path';
import { diskStorage } from 'multer';
import { readdirSync, statSync } from 'fs';

@Controller('api/upload')
export class UploadController {

  @Get('list')
  getUploadedFiles() {
    try {
      const uploadsDir = join(process.cwd(), 'uploads');
      const files = readdirSync(uploadsDir);
      
      const fileList = files.map(filename => {
        const filePath = join(uploadsDir, filename);
        const stats = statSync(filePath);
        
        return {
          filename,
          url: `/uploads/${filename}`,
          size: stats.size,
          uploadedAt: stats.mtime
        };
      });
      
      return { files: fileList };
    } catch (err) {
      return { files: [] };
    }
  }

  @Post()
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: join(process.cwd(), 'uploads'),
      filename: (req, file, callback) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const extension = extname(file.originalname);

        callback(null, uniqueName + extension);
      }
    })
  }))

  uploadFile(@UploadedFile() file: Express.Multer.File) {
    return {
      message: 'File uploaded successfully',
      fileUrl: `/uploads/${file.filename}`,
      originalName: file.originalname,
      mimetype: file.mimetype
    };
  }
}
