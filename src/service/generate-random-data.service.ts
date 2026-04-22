import { Injectable } from '@nestjs/common';
import { faker } from '@faker-js/faker';

interface IMeasure {
    ampers1: number;
    ampers2: number;
    ampers3: number;
    hz: number;
    volL1: number;
    volL2: number;
    volL3: number;
    kwIn: number;
    kva: number;
    kvar: number;
    kwhIn: number;
    pf: number;
    volL1L2: number;
    volL1L3: number;
    volL2L3: number;
    uuidMeter: string;
    target: string;
}

@Injectable()
export class GenerateRandomDataService {
    generateInfo() {
        const hour = new Date().getHours();
        let minA1,
            maxA1,
            minA2,
            maxA2,
            minA3,
            maxA3,
            minVl1,
            maxVl1,
            minVl2,
            maxVl2,
            minVl3,
            maxVl3;
        let minKwIn,
            maxKwIn,
            minKwOut,
            maxKwOut,
            minKva,
            maxKva,
            minKvar,
            maxKvar,
            minKwhIn,
            maxKwhIn,
            minKwhOut,
            maxKwhOut;
        let minPf,
            maxPf,
            minVl1l2,
            maxVl1l2,
            minVl1l3,
            maxVl1l3,
            minVl2l3,
            maxVl2l3;

        if (hour === 0) {
            minKwIn = 6;
            maxKwIn = 8;
            minA1 = 21;
            minA2 = 21;
            minA3 = 19;
            maxA1 = 28;
            maxA2 = 22;
            maxA3 = 21;
            minKva = 8;
            maxKva = 9;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 1) {
            minKwIn = 7;
            maxKwIn = 8;
            minA1 = 21;
            minA2 = 21;
            minA3 = 20;
            maxA1 = 21;
            maxA2 = 22;
            maxA3 = 21;
            minKva = 8;
            maxKva = 9;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 2) {
            minKwIn = 7;
            maxKwIn = 8;
            minA1 = 21;
            minA2 = 21;
            minA3 = 19;
            maxA1 = 21;
            maxA2 = 22;
            maxA3 = 21;
            minKva = 8;
            maxKva = 9;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 3) {
            minKwIn = 7;
            maxKwIn = 8;
            minA1 = 21;
            minA2 = 21;
            minA3 = 18;
            maxA1 = 21;
            maxA2 = 23;
            maxA3 = 20;
            minKva = 8;
            maxKva = 9;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 4) {
            minKwIn = 7;
            maxKwIn = 8;
            minA1 = 21;
            minA2 = 21;
            minA3 = 18;
            maxA1 = 25;
            maxA2 = 23;
            maxA3 = 19;
            minKva = 8;
            maxKva = 9;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 5) {
            minKwIn = 5;
            maxKwIn = 8;
            minA1 = 16;
            minA2 = 16;
            minA3 = 11;
            maxA1 = 25;
            maxA2 = 22;
            maxA3 = 19;
            minKva = 6;
            maxKva = 9;
            minKvar = 0;
            maxKvar = 2;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 6) {
            minKwIn = 5;
            maxKwIn = 10;
            minA1 = 15;
            minA2 = 15;
            minA3 = 11;
            maxA1 = 17;
            maxA2 = 17;
            maxA3 = 16;
            minKva = 5;
            maxKva = 7;
            minKvar = 1;
            maxKvar = 2;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 7) {
            minKwIn = 5;
            maxKwIn = 10;
            minA1 = 15;
            minA2 = 13;
            minA3 = 15;
            maxA1 = 23;
            maxA2 = 30;
            maxA3 = 37;
            minKva = 5;
            maxKva = 11;
            minKvar = 1;
            maxKvar = 2;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 8) {
            minKwIn = 10;
            maxKwIn = 12;
            minA1 = 22;
            minA2 = 20;
            minA3 = 36;
            maxA1 = 27;
            maxA2 = 30;
            maxA3 = 38;
            minKva = 10;
            maxKva = 12;
            minKvar = 1;
            maxKvar = 3;
            minKwhIn = 8;
            maxKwhIn = 10;
        } else if (hour === 9) {
            minKwIn = 10;
            maxKwIn = 12;
            minA1 = 26;
            minA2 = 20;
            minA3 = 37;
            maxA1 = 32;
            maxA2 = 22;
            maxA3 = 46;
            minKva = 11;
            maxKva = 13;
            minKvar = 2;
            maxKvar = 3;
            minKwhIn = 8;
            maxKwhIn = 10;
        } else if (hour === 10) {
            minKwIn = 10;
            maxKwIn = 12;
            minA1 = 31;
            minA2 = 21;
            minA3 = 40;
            maxA1 = 36;
            maxA2 = 24;
            maxA3 = 46;
            minKva = 12;
            maxKva = 14;
            minKvar = 2;
            maxKvar = 3;
            minKwhIn = 11;
            maxKwhIn = 13;
        } else if (hour === 11) {
            minKwIn = 10;
            maxKwIn = 17;
            minA1 = 34;
            minA2 = 23;
            minA3 = 40;
            maxA1 = 36;
            maxA2 = 37;
            maxA3 = 67;
            minKva = 13;
            maxKva = 17;
            minKvar = 2;
            maxKvar = 3;
            minKwhIn = 12;
            maxKwhIn = 13;
        } else if (hour === 12) {
            minKwIn = 17;
            maxKwIn = 23;
            minA1 = 31;
            minA2 = 36;
            minA3 = 66;
            maxA1 = 35;
            maxA2 = 41;
            maxA3 = 80;
            minKva = 16;
            maxKva = 21;
            minKvar = 2;
            maxKvar = 3;
            minKwhIn = 12;
            maxKwhIn = 13;
        } else if (hour === 13) {
            minKwIn = 17;
            maxKwIn = 28;
            minA1 = 31;
            minA2 = 32;
            minA3 = 48;
            maxA1 = 33;
            maxA2 = 41;
            maxA3 = 80;
            minKva = 15;
            maxKva = 21;
            minKvar = 2;
            maxKvar = 3;
            minKwhIn = 14;
            maxKwhIn = 15;
        } else if (hour === 14) {
            minKwIn = 28;
            maxKwIn = 40;
            minA1 = 32;
            minA2 = 32;
            minA3 = 25;
            maxA1 = 45;
            maxA2 = 34;
            maxA3 = 49;
            minKva = 13;
            maxKva = 16;
            minKvar = 2;
            maxKvar = 3;
            minKwhIn = 15;
            maxKwhIn = 18;
        } else if (hour === 15) {
            minKwIn = 40;
            maxKwIn = 51;
            minA1 = 44;
            minA2 = 33;
            minA3 = 33;
            maxA1 = 79;
            maxA2 = 60;
            maxA3 = 55;
            minKva = 13;
            maxKva = 21;
            minKvar = 2;
            maxKvar = 4;
            minKwhIn = 17;
            maxKwhIn = 18;
        } else if (hour === 16) {
            minKwIn = 51;
            maxKwIn = 61;
            minA1 = 78;
            minA2 = 59;
            minA3 = 25;
            maxA1 = 82;
            maxA2 = 60;
            maxA3 = 47;
            minKva = 20;
            maxKva = 27;
            minKvar = 2;
            maxKvar = 4;
            minKwhIn = 20;
            maxKwhIn = 30;
        } else if (hour === 17) {
            minKwIn = 56;
            maxKwIn = 60;
            minA1 = 46;
            minA2 = 46;
            minA3 = 46;
            maxA1 = 60;
            maxA2 = 60;
            maxA3 = 57;
            minKva = 21;
            maxKva = 27;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 22;
            maxKwhIn = 34;
        } else if (hour === 18) {
            minKwIn = 20;
            maxKwIn = 26;
            minA1 = 26;
            minA2 = 23;
            minA3 = 25;
            maxA1 = 67;
            maxA2 = 47;
            maxA3 = 46;
            minKva = 10;
            maxKva = 22;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 13;
            maxKwhIn = 14;
        } else if (hour === 19) {
            minKwIn = 10;
            maxKwIn = 21;
            minA1 = 17;
            minA2 = 21;
            minA3 = 17;
            maxA1 = 27;
            maxA2 = 24;
            maxA3 = 26;
            minKva = 7;
            maxKva = 11;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else if (hour === 20) {
            minKwIn = 6;
            maxKwIn = 11;
            minA1 = 16;
            minA2 = 21;
            minA3 = 17;
            maxA1 = 18;
            maxA2 = 22;
            maxA3 = 19;
            minKva = 7;
            maxKva = 8;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 5;
            maxKwhIn = 6;
        } else if (hour === 21) {
            minKwIn = 6;
            maxKwIn = 7;
            minA1 = 16;
            minA2 = 21;
            minA3 = 16;
            maxA1 = 19;
            maxA2 = 22;
            maxA3 = 18;
            minKva = 7;
            maxKva = 8;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 6;
            maxKwhIn = 7;
        } else if (hour === 22) {
            minKwIn = 6;
            maxKwIn = 7;
            minA1 = 16;
            minA2 = 21;
            minA3 = 16;
            maxA1 = 19;
            maxA2 = 22;
            maxA3 = 18;
            minKva = 7;
            maxKva = 8;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        } else {
            minKwIn = 6;
            maxKwIn = 8;
            minA1 = 16;
            minA2 = 20;
            minA3 = 16;
            maxA1 = 24;
            maxA2 = 22;
            maxA3 = 18;
            minKva = 7;
            maxKva = 8;
            minKvar = 0;
            maxKvar = 1;
            minKwhIn = 7;
            maxKwhIn = 8;
        }

        minVl1 = 129;
        maxVl1 = 131;
        minVl2 = 130;
        maxVl2 = 131;
        minVl3 = 128;
        maxVl3 = 130;
        minPf = 0.9;
        maxPf = 1;
        minVl1l2 = 225;
        maxVl1l2 = 226;
        minVl1l3 = 222;
        maxVl1l3 = 223;
        minVl2l3 = 223;
        maxVl2l3 = 224;

        const finalArray: IMeasure[] = [];

        for (let index = 0; index < 3; index++) {
            const obj = {
                ampers1: faker.number.float({
                    min: minA1,
                    max: maxA1,
                    fractionDigits: 15,
                }),
                ampers2: faker.number.float({
                    min: minA2,
                    max: maxA2,
                    fractionDigits: 15,
                }),
                ampers3: faker.number.float({
                    min: minA3,
                    max: maxA3,
                    fractionDigits: 15,
                }),
                hz: faker.number.float({ min: 58, max: 61, fractionDigits: 15 }),
                volL1: faker.number.float({ min: minVl1, max: maxVl1, fractionDigits: 15 }),
                volL2: faker.number.float({
                    min: minVl2,
                    max: maxVl2,
                    fractionDigits: 15,
                }),
                volL3: faker.number.float({ min: minVl3, max: maxVl3, fractionDigits: 15 }),
                kwIn: faker.number.float({ min: minKwIn, max: maxKwIn, fractionDigits: 15 }),
                kva: faker.number.float({ min: minKva, max: maxKva, fractionDigits: 15 }),
                kvar: faker.number.float({ min: minKvar, max: maxKvar, fractionDigits: 15 }),
                kwhIn: faker.number.float({ min: minKwhIn, max: maxKwhIn, fractionDigits: 15 }),
                pf: faker.number.float({ min: minPf, max: maxPf, fractionDigits: 15 }),
                volL1L2: faker.number.float({ min: minVl1l2, max: maxVl1l2, fractionDigits: 15 }),
                volL1L3: faker.number.float({ min: minVl1l3, max: maxVl1l3, fractionDigits: 15 }),
                volL2L3: faker.number.float({ min: minVl2l3, max: maxVl2l3, fractionDigits: 15 }),
                uuidMeter: `${process.env.ID_METER}${index}`,
                target: 'board',
            };
            finalArray.push(obj);
        }

        return finalArray;
    }
}
