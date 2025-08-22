import {collection, addDoc} from "firebase/firestore"
import { NextResponse } from "next/server"
import {db} from "../../../db/firebaseConfig"

export async function  POST(request: Request) {
    try{
        const {email, password}= await request.json() //recuperation d'infos en destricturation

        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const bcrypt = require('bcrypt')

        const hashedPassword = await bcrypt.hash(password, 10);
        const userCollection = collection(db, "users") //users est le nom de la collection
        const userRef = await addDoc(userCollection, {
            email : email,
            password: hashedPassword
        }
        )
        return NextResponse.json({sucess: "Compte ajoute", userId: userRef.id})
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    }catch(error: any){
        return NextResponse.json({error: error.message}, {status: 500})
    }
}