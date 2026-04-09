import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class SendDataService {
  constructor(private readonly httpService: HttpService) { }

  async sendDataToInflux(data) {
    const resp = await firstValueFrom(
      this.httpService.post(
        `${process.env.DB_INFLUX_HOST}/api/v3/write_lp?db=${process.env.DB_INFLUX_DB}`,
        data,
        {
          headers: {
            'Content-Type': 'text/plain',
            Authorization: `Bearer ${process.env.DB_INFLUX_TOKEN}`,
          },
        },
      ),
    );
    return resp;
  }
}
