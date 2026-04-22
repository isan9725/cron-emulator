import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ReadFileService } from './read-file.service';
import { SendDataService } from './send-data.service';
import { GenerateRandomDataService } from './generate-random-data.service';

@Injectable()
export class EmulatorService {
  private readonly logger = new Logger(EmulatorService.name);

  constructor(
    private readonly readFileService: ReadFileService,
    private readonly sendDataService: SendDataService,
    private readonly generateRandomData: GenerateRandomDataService,
  ) { }

  @Cron('20 * * * * *')
  async emulatorCron() {
    /*const record: any = this.readFileService.readCsvFile(
      'C:\\Users\\isan_\\Desktop\\Projects\\cron-emulator\\Simulated_eGauge.csv',
    );*/
    const random = this.generateRandomData.generateInfo();
    let data = '';
    //`energy2,targetmeasure=transformer,clientId=uuidclient,locationId=uuidlocation,gatewayId=uuidgateway,deviceId=uuidserialsensor voltsL1=${random.volL1},voltsL2=${random.volL2},voltsL3=${random.volL3},ampers1=${random.ampers1},ampers2=${random.ampers2},ampers3=${random.ampers3},hz=${random.hz},kwIn=${random.kwIn},kwOut=0,kva=${random.kva},kvar=${random.kvar},kwhIn=${random.kwhIn},kwhOut=0,pf=${random.pf},voltsL1L2=${random.volL1L2},voltsL1L3=${random.volL1L3},voltsL2L3=${random.volL2L3} ${Math.floor(Date.now() / 1000)}`;
    random.forEach((item) => {
      data += `${process.env.DB_INFLUX_SCHEMA},targetmeasure=${item.target},clientId=uuidclient,locationId=uuidlocation,gatewayId=${process.env.ID_GATEWAY},deviceId=${item.uuidMeter} voltsL1=${item.volL1},voltsL2=${item.volL2},voltsL3=${item.volL3},ampers1=${item.ampers1},ampers2=${item.ampers2},ampers3=${item.ampers3},hz=${item.hz},kwIn=${item.kwIn},kwOut=0,kva=${item.kva},kvar=${item.kvar},kwhIn=${item.kwhIn},kwhOut=0,pf=${item.pf},voltsL1L2=${item.volL1L2},voltsL1L3=${item.volL1L3},voltsL2L3=${item.volL2L3} ${Math.floor(Date.now() / 1000)}\n`;
    });
    //console.log(random);
    console.log(data);
    this.sendDataService.sendDataToInflux(data);
  }
}
