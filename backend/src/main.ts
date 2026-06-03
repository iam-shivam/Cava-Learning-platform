import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Set global endpoint routing prefix
  app.setGlobalPrefix('api/v1');

  // Configure cookie-parser middleware for cookie-based refresh tokens
  app.use(cookieParser());

  // Enforce global validations pipes with white-list parameters
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    })
  );

  // Configure Cross-Origin Resource Sharing (CORS) with support for credentials
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:3000'], // React Vite defaults
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept, Authorization',
  });

  const port = process.env.PORT ?? 5000;
  await app.listen(port);
  console.log(`Cava API Gateway listening on port ${port} with dynamic CORS whitelists`);
}
bootstrap();
