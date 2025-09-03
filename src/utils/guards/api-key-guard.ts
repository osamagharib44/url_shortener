import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { Reflector } from '@nestjs/core';
  import { ConfigService } from '@nestjs/config';
  import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
  
  @Injectable()
  export class ApiKeyGuard implements CanActivate {
    constructor(
      private reflector: Reflector,
      private configService: ConfigService,
    ) {}
  
    canActivate(context: ExecutionContext): boolean {
      const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
        context.getHandler(),
        context.getClass(),
      ]);
  
      if (isPublic) return true;
      
      const appConfig = this.configService.get('app')
      const requiredApiKey = appConfig.api_key
      
      const request = context.switchToHttp().getRequest();
      const apiKey = request.headers['x-api-key'];
      
      if (!apiKey || apiKey != requiredApiKey) {
        throw new UnauthorizedException('Invalid API key');
      }
  
      return true;
    }
  }
  