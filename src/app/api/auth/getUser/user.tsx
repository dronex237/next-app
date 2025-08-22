import {getServerSession} from "next-auth"
import { authOptions } from "../../../../app/lib/authOptions";
import {NextResponse} from "next/server"

export async function GET() {
    const session = await getServerSession(authOptions) //va recuperer la session utilisateur a patir de notre serveur 

    if(!session){
        return NextResponse.json({error: "Non autorise"}, {status: 400})
    }
    return NextResponse.json({sucess: session}, {status: 200})
}