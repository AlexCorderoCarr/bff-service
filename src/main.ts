import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.enableCors({
    origin: config.get<string>(
      'FRONTEND_ORIGIN',
      'http://localhost:5173',
    ),
    methods: ['GET', 'OPTIONS'],
  });

  const port = Number(config.get('PORT', 3000));

  await app.listen(port);

  console.log(
    `BFF disponible en http://localhost:${port}`,
  );
}

void bootstrap();
