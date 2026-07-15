import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // Overrides standard behavior to handle custom error reporting if necessary
  canActivate(context: ExecutionContext) {
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any) {
    // If token validation fails, intercept and return clear feedback
    if (err || !user) {
      throw new UnauthorizedException('Access denied. Valid security token is missing or expired.');
    }
    return user;
  }
}
