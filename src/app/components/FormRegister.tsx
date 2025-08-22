import React from "react";

import { toast } from "react-toastify";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../db/firebaseConfig";
import { useRouter } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
}
const formSchema = z
  .object({
    email: z
      .string()
      .min(1, { message: "Ce champs est requis" })
      .email("format non valide")
      .max(300, "Votre email doit faire au minimum 300 caractere"),
    password: z
      .string()
      .min(6, {
        message: "Le mot de passe doit contenir au minimun 6 caracteres",
      }),
    confirmPassword: z
      .string()
      .min(6, {
        message: "Le mot de passe doit contenir au minimun 6 caracteres",
      }),
  })
  .refine(
    ({ confirmPassword, password }) => {
      return confirmPassword === password;
    },
    {
      message: "Les mots de passe ne conspondent pas!",
      path: ["confirmPassword"],
    }
  );

async function addUserToFirestore(userId: string, email: string) {
  try {
    const userRed = doc(db, "users", userId);
    await setDoc(userRed, {
      email: email,
    });
  } catch (error) {
    console.error(error);
  }
}

export default function FormRegister() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      const user = userCredential.user;
      await addUserToFirestore(user.uid, values.email);

      router.push("/dashboard");
      toast.success("compte cree avec success");
    } catch (error: any) {
      toast.error(error.message);
    }
  }
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-[800px] flex flex-col gap-2 bg-slate-50 p-5 rounded-md shadow-md"
      >
        <label htmlFor="Email" className="text-slate-900">
          Email
        </label>
        <input
          {...register("email")}
          type="email"
          className="h-10 border-slate-900 p-4 rounded-md border"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        <label htmlFor="Password" className="text-slate-900">
          Password
        </label>
        <input
          {...register("password")}
          type="password"
          className="h-10 border-slate-900 p-4 rounded-md border"
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}
        <label htmlFor="confirmPassword" className="text-slate-900">
          confirm Password
        </label>
        <input
          {...register("confirmPassword")}
          type="password"
          className="h-10 border-slate-900 p-4 rounded-md border"
        />
        {errors.confirmPassword && (
          <p className="text-red-500">{errors.confirmPassword.message}</p>
        )}
        <button type="submit" className="bg-gray-600 px-3 py-1 5 text-white my-3 rounded-md hover:bg-gray-700">
            Inscription
        </button>
        <a href="#" onClick={()=> router.push('/login')} className="text-red-500 hover:text-red-600"> Deja un compte? connectez-vous</a>
      </form>
    </>
  );
}
