import {TypeAnnotations} from "./basics/type-annotations.ts";
import {Types} from "./basics/types.ts";
import {Functions} from "./basics/functions.ts";
import {Interfaces} from "./basics/interfaces/interfaces.ts";
import {UserApiService} from "./basics/interfaces/user_api_service.ts";
import type {CreateUserRequest} from "./basics/interfaces/models/create_user_request.ts";
import type {ApiResponse} from "./basics/interfaces/models/api_response.ts";
import type {User} from "./basics/interfaces/models/user.ts";
import {ApiService} from "./basics/interfaces/service/api_service.ts";

const typeAnnotations = new TypeAnnotations();
const types = new Types();
const functions = new Functions();


// typeAnnotations.run();
// types.run();
// functions.run();


// interfaces
const interfaces = new Interfaces();
// interfaces.run();

const request: CreateUserRequest = {
    name: "Artem",
    email: "artem@test.com",
    role: "admin",
};
const api_service = new ApiService()
const response = api_service.createUser(request)
console.log(response)
api_service.deleteUser(response.data.id)