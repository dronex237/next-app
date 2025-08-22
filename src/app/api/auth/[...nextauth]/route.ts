import NextAuth from "next-auth";
import { authOptions } from "../../../../app/lib/authOptions";

const handler =  NextAuth(authOptions) // creation du gestionnaire d'authentification

export {handler as GET, handler as POST};