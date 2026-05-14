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
                email: 'alice.demo@example.com',
                bio: 'Alice egy átlagos demo felhasználó, aki a profil oldal IDOR bemutatójához használható.'
            },
            {
                username: 'bob',
                password: 'bob123',
                email: 'bob.demo@example.com',
                bio: 'Bob adatai szándékosan elérhetők URL-ben módosított user ID használatával.'
            },
            {
                username: 'charlie',
                password: 'charlie123',
                email: 'charlie.demo@example.com',
                bio: 'Charlie profilja jól használható annak szemléltetésére, hogy más felhasználó adatai is módosíthatók.'
            },
            {
                username: 'diana',
                password: 'diana123',
                email: 'diana.demo@example.com',
                bio: 'Diana egy további teszt felhasználó a több felhasználós sérülékenységi demókhoz.'
            },
            {
                username: 'erik',
                password: 'erik123',
                email: 'erik.demo@example.com',
                bio: 'Erik profilja a CSRF és IDOR demonstrációk ellenőrzéséhez használható.'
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
