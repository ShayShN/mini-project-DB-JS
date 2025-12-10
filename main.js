import { createUser, readUserByID, updateUser, deleteUser, searchByUsername } from "./service.js";
import { DB } from "./db.js";
import { question as input} from "readline-sync"

function main() {
    let choichUser
    while (choichUser !== '7') {
        console.log(`
                    1. List all users 
                    2. Create user
                    3. Read user by ID
                    4. Update user
                    5. Delete use
                    6. Search by username
                    7. Exit`);
        choichUser = input("enter your choice: ")
        switch (choichUser) {
            case '1':
                console.table(DB.users)
                break;
            case '2':
                createUser(DB)
                break
            case '3':
                readUserByID(DB)
                break
            case '4':
                updateUser(DB)
                break
            case '5':
                deleteUser(DB)
                break
            case '6':
                searchByUsername(DB)
                break
            case '7':
                break
            default:
                break;
        }
    }          

}

main()



