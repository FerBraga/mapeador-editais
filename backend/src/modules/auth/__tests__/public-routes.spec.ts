import { APP_GUARD, Reflector } from '@nestjs/core';
import { PATH_METADATA } from '@nestjs/common/constants';
import { ExecutionContext } from '@nestjs/common';
import { readdirSync, statSync } from 'fs';
import { join } from 'path';
import { AppModule } from '../../../app.module';
import { JwtAuthGuard } from '../jwt-auth.guard';
import { IS_PUBLIC_KEY } from '../public.decorator';

function controllerFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return controllerFiles(path);
    return name.endsWith('.controller.ts') ? [path] : [];
  });
}

describe('global authentication', () => {
  it('registers JwtAuthGuard for the whole application', () => {
    const providers = Reflect.getMetadata('providers', AppModule);
    expect(providers).toContainEqual({ provide: APP_GUARD, useClass: JwtAuthGuard });
  });

  it('leaves only register, login and health public', () => {
    const publicRoutes: string[] = [];
    for (const file of controllerFiles(join(__dirname, '../../..'))) {
      for (const controller of Object.values<any>(require(file))) {
        if (Reflect.getMetadata(PATH_METADATA, controller) === undefined) continue;
        const classIsPublic = Reflect.getMetadata(IS_PUBLIC_KEY, controller);
        for (const method of Object.getOwnPropertyNames(controller.prototype)) {
          const handler = controller.prototype[method];
          if (method === 'constructor' || Reflect.getMetadata(PATH_METADATA, handler) === undefined) continue;
          if (classIsPublic || Reflect.getMetadata(IS_PUBLIC_KEY, handler)) {
            publicRoutes.push(`${controller.name}.${method}`);
          }
        }
      }
    }
    expect(publicRoutes.sort()).toEqual(['AppController.getHealth', 'AuthController.login', 'AuthController.register']);
  });

  it('lets a public handler through without a token', () => {
    const reflector = new Reflector();
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(true);
    const context = { getHandler: jest.fn(), getClass: jest.fn() } as unknown as ExecutionContext;

    expect(new JwtAuthGuard(reflector).canActivate(context)).toBe(true);
  });
});
