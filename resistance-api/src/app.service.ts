import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }


  getHealth(): any {
      return {
        service: 'resistance-api',
        autor: 'cesar mosquera',
        version: '0.0.1',
      };
    }
}
