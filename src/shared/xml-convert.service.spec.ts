import { Test, TestingModule } from '@nestjs/testing';
import { XmlConvertService } from './xml-convert.service';

describe('XmlConvertService', () => {
  let service: XmlConvertService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [XmlConvertService],
    }).compile();

    service = module.get<XmlConvertService>(XmlConvertService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
