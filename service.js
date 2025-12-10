import { nanoid } from "nanoid"
import { question as input} from "readline-sync"



export function createUser(db) {
    const askUser = input("enter a user name: ")
    const askRole = input("enter a role: ")
    const generteId = nanoid(5)
    db.lastUpdate = new Date()
    db.users.push({'id': generteId, 'userName': askUser, 'role': askRole})
}

export function readUserByID(db) {
    const askId = input("enter ID to search: " )
    const showUser = db.users.find((user) => user.id === askId)
    if (showUser){
        console.log(showUser)
        return;
    }
    else {console.log("not found!");
        return
    }

}
export function updateUser(db) {
    let askID = input("enter ID to update: ")
    const check = db.users.find((user) => user.id === askID)
    if (check) {
        check.role = input(`enter a update role: `)  
        db.lastUpdate = new Date()
        return  
    }
    else {console.log("this ID not exist!")
        return
    }
    
}

export function deleteUser(db) {
    const askUser = input("enter ID to delete: ")
    const searchDelete = db.users.findIndex((user) => user.id === askUser)
    if (searchDelete !== -1) {
        const userAction = input("are you shour? Y/N: ").toUpperCase()
        if (userAction === 'Y') {
            db.users.splice(searchDelete, 1)
            db.lastUpdate = new Date()
            return
        }else {console.log("not action");
            return
        }
    }
    else {console.log("this ID not found!");
        return
    }
}

export function searchByUsername(db) {
    const askTest = input("enter a partial text: ")
    const arrText = db.users.filter((user) => user.username.includes(askTest))

    if (arrText.length > 0){
        db.lastUpdate = new Date()
        console.table(arrText)
        
    }       
    else {console.log("not found");
    }
    
    
    
}