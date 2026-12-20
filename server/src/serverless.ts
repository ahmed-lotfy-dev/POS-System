import 'reflect-metadata'
import 'dotenv/config'
import express from 'express'
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'

import { AppModule } from './app.module'
import { ResponseInterceptor } from './common/interceptors/response.interceptor'
import { HttpExceptionFilter } from './common/filters/http-exception.filter'
import { LoggingInterceptor } from './common/interceptors/logging.interceptor'

let cached: express.Express | null = null

export async function getExpressApp(): Promise<express.Express> {
  if (cached) return cached

  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log'],
  })

  app.useGlobalFilters(new HttpExceptionFilter())
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }))
  app.useGlobalInterceptors(new LoggingInterceptor())
  app.useGlobalInterceptors(new ResponseInterceptor())

  const config = new DocumentBuilder()
    .setTitle('Pos-System Backend Server')
    .setDescription(
      'Pos system backend made with nestjs for pos system vite app',
    )
    .setVersion('1.0')
    .build()

  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api/docs', app, document)

  app.enableCors({
    credentials: true,
    allowedHeaders: '*',
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      if (!origin) return callback(null, true)
      const allowed =
        origin === 'http://localhost:3000' ||
        origin === 'https://pos-system-app.alotfy.site' ||
        /^https:\/\/[a-z0-9-]+\.alotfy\.site$/.test(origin) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin)
      callback(null, allowed)
    },
  })

  await app.init()
  cached = app.getHttpAdapter().getInstance()
  return cached
}
