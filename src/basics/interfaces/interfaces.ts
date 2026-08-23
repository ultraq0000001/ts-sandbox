import type {CreateUserRequest} from "./models/create_user_request.ts";
import {UserApiService} from "./user_api_service.ts";
import type {ApiResponse} from "./models/api_response.ts";
import type {User} from "./models/user.ts";
import type {AdminUser} from "./models/admin_user.ts";

export class Interfaces{


    run(): void{
        console.log("\n --- Interfaces ---")

        const request: CreateUserRequest = {
            name: "Sid",
            email: "sid@slipknot.com",
            role: "admin",
        };

        const userApi = new UserApiService();
        const response: ApiResponse<User> = userApi.createUser(request);

        console.log("\n Response:");
        console.log(response);

        console.log("\nCreated user:");
        console.log(response.data);

        console.log("\nUser name:");
        console.log(response.data.name);
    }

    //interfaces extends
    createAdminUser(){

        const admin: AdminUser = {
            id: 1,
            name: "Artem",
            email: "artem@test.com",
            role: "admin",
            permissions: [
                "create_user",
                "delete_user",
                "restart_server",
            ],
        }
    }


}