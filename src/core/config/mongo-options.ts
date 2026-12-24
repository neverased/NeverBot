import { ConfigService } from '@nestjs/config';

export function mongoOptions(config: ConfigService) {
  const uri = config.get<string>('MONGO_URI');
  if (uri) return { uri };

  const host = config.get<string>('MONGO_HOST');
  const user = config.get<string>('MONGO_USER');
  const pw = config.get<string>('MONGO_PW');
  if (!host || !user || !pw) {
    throw new Error(
      'Set MONGO_URI or all of MONGO_HOST, MONGO_USER and MONGO_PW',
    );
  }
  return { uri: `mongodb+srv://${user}:${pw}@${host}/` };
}
