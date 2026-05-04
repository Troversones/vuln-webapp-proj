import { Injectable, OnModuleInit } from "@nestjs/common";
import { UsersService } from "./user/user.service";

@Injectable()
export class DatabaseSeederService implements OnModuleInit {
    
    constructor(private userService: UsersService) {}

    async onModuleInit() {
        await this.seed();
    }

    private async seed() {
        const users = [
            {
                username: 'alice',
                password: 'alice123',
                email: 'alice@test.com',
                bio: 'Alice bio'
            },
            {
                username: 'habbab',
                password: 'habbab123',
                email: 'habbab@test.com',
                bio: 'Habbab bio'
            },
            {
                username: 'trevor',
                password: 'trevor123',
                email: 'trevor@test.com',
                bio: 'Trevor bio'
            }
        ];

        for (const user of users) {
            const existingUser = await this.userService.findByUsername(user.username);
        
            if (!existingUser) {
                await this.userService.create(user);
            }
        }

        console.log('[Seed] Database seeding completed.');
    }

}