import { Injectable } from '@nestjs/common';
import { parse } from 'csv-parse/sync';
import * as fs from 'fs';

@Injectable()
export class ReadFileService {

  readCsvFile(filePath: string) {
    const fileContent = fs.readFileSync(filePath, { encoding: 'utf-8' });
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
    });

    const randomIndex = Math.floor(Math.random() * records.length);

    return records[randomIndex];
  }

}
