//on est en rendu cote client
"use client";
import ButtonProviders from '../components/ButtonProviders';
import FormRegister from '../components/FormRegister';



export default function RegisterPage() {


  return (
    <div className="h-screen w-full flex items-center justify-center flex-col gap-8">
      <h1 className="text-4xl text-gray-700 uppercase font-black">INSCRIPTION</h1>
      
      <FormRegister/>
      <ButtonProviders/>
    </div>
  );
}
