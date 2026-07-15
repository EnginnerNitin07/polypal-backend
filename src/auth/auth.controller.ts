import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Authentication') // Places this route inside the "Authentication" tab in Swagger UI
@Controller('auth') // Sets base endpoint route to: http://localhost:3000/auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK) // Overrides default 201 Created to a standard 200 OK
  @ApiOperation({ summary: 'Authenticate user profile credentials and return token' })
  @ApiResponse({ 
    status: 200, 
    description: 'Login successful. Returns access token string and user overview.' 
  })
  @ApiResponse({ status: 401, description: 'Invalid email address or password sequence.' })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
