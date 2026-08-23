import type {ApiResponse} from "./models/api_response.ts";
import type {CreateUserRequest} from "./models/create_user_request.ts";
import type {User} from "./models/user.ts";

export class UserApiService{

    createUser(request: CreateUserRequest): ApiResponse<User> {

        console.log("POST /users");
        console.log("Request:", request);

        // Imagine that this response came from backend
        const createdUser: User = {
            id: 101,
            name: request.name,
            email: request.email,
            role: request.role,
        };

        return {
            status: 201,
            data: createdUser,
            message: "User created successfully",
        };
    }
}