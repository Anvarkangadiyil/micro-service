import { USER_SERVICE_URL } from "../config/env.js";

export class UserServices{
    
    static instance;
    static getInstance(){
        if(!UserServices.instance){
            UserServices.instance = new UserServices();
        }
        return UserServices.instance;
    }

    constructor(){
      this.apiUrl = `${USER_SERVICE_URL}/user`;   
    }

    async findByUserId (userId){
        try {
            const response = await fetch(`${this.apiUrl}/${userId}`);
            if (!response.ok) {
                return null;
            }
            const data = await response.json();
            return data.success ? data.data : null;
        } catch (error) {
            console.error("Error connecting to User Service:", error.message);
            return null;
        }
    }
    
}

// Pre-initialize instance so UserServices.instance is available
UserServices.instance = UserServices.getInstance();