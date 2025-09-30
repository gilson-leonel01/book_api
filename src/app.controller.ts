import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('apps')
export class BooksController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getAll(): string {
    return this.appService.getHello();
  }
}
