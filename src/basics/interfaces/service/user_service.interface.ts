import type {CreateUserRequest} from "../models/create_user_request.ts";
import type {ApiResponse} from "../models/api_response.ts";
import type {User} from "../models/user.ts";

export interface UserService {
    createUser(request: CreateUserRequest): ApiResponse<User>;

    deleteUser(id: number): void;
}