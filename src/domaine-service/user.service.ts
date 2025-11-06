import { UserRepository } from "../ports/user.repository";

export class UserSerice {
    constructor(private readonly userRepository : UserRepository) {}

    async checkExistanceAndApproval(userId: string): Promise<boolean> {
        if (!userId) {
            throw new UserIdRequired();
        }
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throw new UserNotExist(userId);
        }
        if(!user.isApproved()) {
            throw new UserNotApproved(userId);
        }
        return true;
    }
}

class UserIdRequired extends Error {
    constructor() {
        super(`User id is required`);
    }
}

class UserNotExist extends Error {
    constructor(userId: string) {
        super(`User with id ${userId} does not exist`);
    }
}

class UserNotApproved extends Error {
    constructor(userId: string) {
        super(`User with id ${userId} is not approved`);
    }
}