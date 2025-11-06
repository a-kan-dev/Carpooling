import { User } from "../domain/user.domain";

export interface UserRepository {
    getById(userId: string): Promise<User>;
}