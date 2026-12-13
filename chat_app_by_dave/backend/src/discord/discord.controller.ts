import { ClassSerializerInterceptor, Controller, Get, UseInterceptors, UsePipes, ValidationPipe } from '@nestjs/common';
import { DiscordService } from './discord.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Discord')
//@ApiBearerAuth()
@Controller('discord')
@UseInterceptors(ClassSerializerInterceptor)
@UsePipes(
  new ValidationPipe({
    whitelist: false,
    forbidNonWhitelisted: false,
    transform: false,
  }),
)
export class DiscordController {
  constructor(private readonly appService: DiscordService) {}
  
}
