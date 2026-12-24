import { ConfigService } from '@nestjs/config';

import { mongoOptions } from './mongo-options';

describe('MongoDB configuration', () => {
  beforeEach(() => {
    jest.replaceProperty(process, 'env', {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('uses the configured Atlas host for separate credentials', () => {
    const config = new ConfigService({
      MONGO_USER: 'bot',
      MONGO_PW: 'example',
      MONGO_HOST: 'cluster.example.org',
    });
    expect(mongoOptions(config).uri).toBe(
      'mongodb+srv://bot:example@cluster.example.org/',
    );
  });

  it('prefers the complete URI over Atlas settings', () => {
    const uri = 'mongodb://localhost:27017/neverbot';
    const config = new ConfigService({
      MONGO_URI: uri,
      MONGO_HOST: 'cluster.example.org',
      MONGO_USER: 'bot',
      MONGO_PW: 'example',
    });
    expect(mongoOptions(config).uri).toBe(uri);
  });

  it('requires an explicit host when using separate credentials', () => {
    const config = new ConfigService({
      MONGO_USER: 'bot',
      MONGO_PW: 'example',
    });
    expect(() => mongoOptions(config)).toThrow('MONGO_HOST');
  });
});
