import {
  Controller,
  ForbiddenException,
  Get,
  INestApplication,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

@Controller('contract-fixture')
class ContractFixtureController {
  @Get('quantity')
  quantity(@Query('value', ParseIntPipe) value: number) {
    return { value };
  }

  @Post('body')
  body() {}

  @Get('restricted')
  @UseGuards({
    canActivate() {
      throw new ForbiddenException('internal access details');
    },
  })
  restricted() {}

  @Get('unexpected')
  unexpected() {
    throw new Error('internal database details');
  }
}

describe('HTTP response contract', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [ContractFixtureController],
    }).compile();

    app = moduleFixture.createNestApplication({ logger: false });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('preserves the root greeting', async () => {
    await request(app.getHttpServer()).get('/').expect(200, 'Hello World!');
  });

  it('serves JSON and issues a new request ID for each response', async () => {
    const first = await request(app.getHttpServer())
      .get('/api/v1/health')
      .set('X-Request-Id', 'client-supplied')
      .expect(200, { status: 'ok' })
      .expect('X-Request-Id', /^[0-9a-f-]{36}$/);

    const second = await request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200);
    expect(first.headers['x-request-id']).not.toBe(
      second.headers['x-request-id'],
    );
  });

  it('passes validated values to the controller', async () => {
    await request(app.getHttpServer())
      .get('/contract-fixture/quantity?value=3')
      .expect(200, { value: 3 });
  });

  it.each([
    [
      '/contract-fixture/quantity?value=abc',
      400,
      'BAD_REQUEST',
      'Invalid request',
    ],
    ['/contract-fixture/restricted', 403, 'FORBIDDEN', 'Access denied'],
    ['/missing', 404, 'NOT_FOUND', 'Resource not found'],
    [
      '/contract-fixture/unexpected',
      500,
      'INTERNAL_ERROR',
      'Internal server error',
    ],
  ])(
    'returns a safe, correlated problem for %s',
    async (path, status, code, title) => {
      const response = await request(app.getHttpServer())
        .get(path)
        .expect(status)
        .expect('Content-Type', /application\/problem\+json/)
        .expect('Cache-Control', 'no-store')
        .expect('X-Request-Id', /^[0-9a-f-]{36}$/);

      expect(response.body).toEqual({
        title,
        status,
        type: `urn:shaaj:problem:${code.toLowerCase().replaceAll('_', '-')}`,
        code,
        requestId: response.headers['x-request-id'],
      });
    },
  );

  it('sanitizes malformed JSON before the controller runs', async () => {
    const response = await request(app.getHttpServer())
      .post('/contract-fixture/body')
      .type('json')
      .send('{"example-secret":')
      .expect(400)
      .expect('Content-Type', /application\/problem\+json/);

    expect(response.body).toEqual({
      title: 'Invalid request',
      status: 400,
      type: 'urn:shaaj:problem:bad-request',
      code: 'BAD_REQUEST',
      requestId: response.headers['x-request-id'],
    });
    expect(response.headers['x-request-id']).toMatch(/^[0-9a-f-]{36}$/);
  });
});
