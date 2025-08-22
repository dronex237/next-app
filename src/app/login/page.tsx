"use client";
import ButtonProviders from '../components/ButtonProviders';
import FormLogin from '../components/FormLogin';



export default function LoginPage() {


  return (
    <div className="h-screen w-full flex items-center justify-center flex-col gap-8">
      <h1 className="text-4xl text-gray-700 uppercase font-black">CONNEXION</h1>
      
      <FormLogin/>
      <ButtonProviders/>
    </div>
  );
}
