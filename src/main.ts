import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.useGlobalPipes(new ValidationPipe({
    whitelist:true,
    transform:true
  }))

  const config = new DocumentBuilder().addBearerAuth().build()
  const  documentFactory = () => SwaggerModule.createDocument(app,config)
  SwaggerModule.setup("swagger", app, documentFactory)
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
