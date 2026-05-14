import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './user.service';

@Controller('/api/user')
export class UserController {

    constructor(private userService: UsersService) {}

    //GET /api/user
    @Get()
    findAll() {
        return this.userService.findall();
    }

    //GET /api/user/:id
    @Get(':id')
    findById(@Param('id') id: string) {
        return this.userService.findById(Number(id));
    }

    //POST /api/user/login
    @Post('login')
    async login(@Body() body: any) {
        const { username, password } = body;

        const user = await this.userService.findByUsername(username);

        if (!user || user.password !== password) {
            return { error: 'Hibás felhasználónév vagy jelszó' };
        }
        
        return { 
            id: user.id,
            username: user.username
        };
    }

    //Put /api/user/:id
    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.userService.update(Number(id), body);
    }

    // POST /api/user/:id/update - useful for HTML forms and CSRF demo
    @Post(':id/update')
    updateFromForm(@Param('id') id: string, @Body() body: any) {
        return this.userService.update(Number(id), body);
    }
}
