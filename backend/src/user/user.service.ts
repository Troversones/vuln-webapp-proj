import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(UserEntity)
        private repo: Repository<UserEntity>,
    ) {}

    findall(){
        return this.repo.find();
    }

    findById(id: number){
        return this.repo.findOne({ where: { id } });
    }

    findByUsername(username: string){
        return this.repo.findOne({ where: { username } });
    }

    create(data: {
        username: string;
        password: string;
        email: string;
        bio?: string;
    }) {
        const user = this.repo.create(data);
        return this.repo.save(user);
    }

    async update(id: number, data: Partial<any>){
        const user = await this.repo.findOne({ where: { id } });
        if(!user) {
            throw new Error('Felhasználó nem található');
        }

        Object.assign(user, data);

        return this.repo.save(user);
    }
}
