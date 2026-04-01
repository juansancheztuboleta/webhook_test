import { Test, TestingModule } from '@nestjs/testing';
import { ApiSettingsService } from './api-settings.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ApiSettings } from './entities/api-settings.entity';

describe('ApiSettingsService', () => {
  let service: ApiSettingsService;

  const repoMock = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ApiSettingsService,
        { provide: getRepositoryToken(ApiSettings), useValue: repoMock },
      ],
    }).compile();

    service = module.get<ApiSettingsService>(ApiSettingsService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findCatalogUser consulta por name correcto y retorna el resultado', async () => {
    const expected = { id: 1, name: 'catalogUser-key1', value: 'user' } as any;
    repoMock.findOne.mockResolvedValueOnce(expected);

    const res = await service.findCatalogUser('key1');

    expect(repoMock.findOne).toHaveBeenCalledWith({ where: { name: 'catalogUser-key1' } });
    expect(res).toBe(expected);
  });

  it('findCatalogPassword consulta por name correcto y retorna el resultado', async () => {
    const expected = { id: 2, name: 'catalogPassword-key2', value: 'pass' } as any;
    repoMock.findOne.mockResolvedValueOnce(expected);

    const res = await service.findCatalogPassword('key2');

    expect(repoMock.findOne).toHaveBeenCalledWith({ where: { name: 'catalogPassword-key2' } });
    expect(res).toBe(expected);
  });

  it('findSoapUri consulta por name correcto y retorna el resultado', async () => {
    const expected = { id: 3, name: 'soapUri-key3', value: 'http://soap' } as any;
    repoMock.findOne.mockResolvedValueOnce(expected);

    const res = await service.findSoapUri('key3');

    expect(repoMock.findOne).toHaveBeenCalledWith({ where: { name: 'soapUri-key3' } });
    expect(res).toBe(expected);
  });

  it('retorna null cuando no hay registro', async () => {
    repoMock.findOne.mockResolvedValueOnce(null);

    const res = await service.findCatalogUser('missing');

    expect(repoMock.findOne).toHaveBeenCalledWith({ where: { name: 'catalogUser-missing' } });
    expect(res).toBeNull();
  });
});
