import { useState } from "react"
import { Login } from "./Login"
import { R } from './R'

export const Main = () => {

    const users = [
        { userName: "Elisheva", Email: "g@113", pwd: "8989546" },
        { userName: "Elia", Email: "g@113", pwd: "8989546" },
        { userName: "Riki", Email: "g@113", pwd: "8989546" },
        { userName: "Chani", Email: "g@113", pwd: "8989546" },
        { userName: "Rut", Email: "g@113", pwd: "8989546" },
        { userName: "Shani", Email: "g@113", pwd: "8989546" }
    ]

    const addUser = (user) => {
        let index
        for (let index = 0; index < users.length; index++) {
            if (users[index].Email == user.Email) {
                  alert("error")
            }
        }
        users.push(user)
        console.log(users)
    }



    const enter = (Email, pwd) => {
        let index
        for (let index = 0; index < users.length; index++) {
            if (users[index].Email == Email && users[index].pwd == pwd) {
                alert("you can login!!   welcome     ")
                return
            }
        }
        alert("login failed")
    }
    return <>
      <R add={addUser}></R>
       <Login></Login>
    </>

}