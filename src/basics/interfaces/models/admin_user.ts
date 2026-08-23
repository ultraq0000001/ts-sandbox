import type {User} from "./user.ts";

export interface AdminUser extends User{
    permissions: string[];
}