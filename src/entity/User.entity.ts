import {Entity, PrimaryGeneratedColumn,Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn} from "typeorm"

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id:number

    @Column({nullable:false})
    firstname:string

    @Column({nullable:false})
    lastname:string

    @Column({unique:true})
    email:string

    @Column()
    password:string

    @CreateDateColumn()
    created_at:Date

    @UpdateDateColumn()
    updated_at:Date

    
    @DeleteDateColumn()
    deleted_at:Date
}
export default User;

