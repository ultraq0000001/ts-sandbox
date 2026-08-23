import type {UserService} from "./user_service.interface.ts";
import type {ApiResponse} from "../models/api_response.ts";
import type {CreateUserRequest} from "../models/create_user_request.ts";
import type {AdminUser} from "../models/admin_user.ts";

export class ApiService implements UserService {

    createUser(request: CreateUserRequest): ApiResponse<AdminUser> {
        const createdUser: AdminUser = {
            id: 13511842,
            name: request.name,
            email: request.email,
            role: request.role,
            permissions: ["super-admin"]
        };

        return {
            status: 201,
            data: createdUser,
            message: "User created successfully",
        };
    }

    deleteUser(id: number): void {
        console.log(`User with id ${id} deleted`);
    }

}