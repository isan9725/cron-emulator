import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScheduleModule } from '@nestjs/schedule';
import { EmulatorService } from './service/emulator.service';
import { ReadFileService } from './service/read-file.service';
import { SendDataService } from './service/send-data.service';
import { HttpModule } from '@nestjs/axios';
import { GenerateRandomDataService } from './service/generate-random-data.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ScheduleModule.forRoot(), HttpModule, ConfigModule.forRoot()],
  controllers: [AppController],
  providers: [
    AppService,
    EmulatorService,
    ReadFileService,
    SendDataService,
    GenerateRandomDataService,
  ],
})
export class AppModule { }
