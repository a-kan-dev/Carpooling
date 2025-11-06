type UserProps = {
    id: string;
    firstName: string;
    lastName: string;
    birthDate: Date;
    approved: boolean;
}
export class User {

    private MAJOR_AGE = 18;
    
    constructor(
        public readonly props: UserProps
    ){}

    isApproved(): boolean {
        return this.props.approved;
    }

    isMajor(): boolean {
        const today = new Date();
        const birthDate = this.props.birthDate;
        let age = today.getFullYear() - birthDate.getFullYear();
       return age >= this.MAJOR_AGE;
    }    
}