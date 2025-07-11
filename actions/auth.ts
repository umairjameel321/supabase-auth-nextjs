"use server";
import { revalidatePath } from  "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { headers } from "next/headers";


export async function getUserSession() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    console.error("Error fetching session:", error);
    return null;
  }

  return {status :"success",user :data.session?.user };//dont take session.user afterwards
}

export async function signUp(formData: FormData) {
  const supabase = await createClient();
  const credentials = {
    username: formData.get("username")as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    // role : formData.get("role") as string,
  }

  console.log(credentials , "data cred")


  const { data, error } = await supabase.auth.signUp(
    {
      email: credentials.email,
      password: credentials.password,
      options: {
        data: {
          username: credentials.username,
        },
      },
    },
    );

  if (error) {
    return { status: error?.message, user:null };
  } else if (data?.user?.identities?.length === 0) {
    return { status: "user with this email already exists " , user: null }; 

  // Revalidate the path to update the session
  revalidatePath("/","layout"); 
  return { status: "success", user:data.user};
}
  
  // Redirect to the home page after successful sign up

  return { status: "success" };
}


export async function signUpCompany(formData: FormData) {
  const supabase = await createClient();
  const credentials = {
    username: formData.get("username")as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    // role : formData.get("role") as string,
  }

  console.log(credentials , "data cred")


  const { data, error } = await supabase.auth.signUp(
    {
      email: credentials.email,
      password: credentials.password,
      options: {
        data: {
          username: credentials.username,
        },
      },
    },
    );

  if (error) {
    return { status: error?.message, user:null };
  } else if (data?.user?.identities?.length === 0) {
    return { status: "user with this email already exists " , user: null }; 

  // Revalidate the path to update the session
  revalidatePath("/","layout"); 
  return { status: "success", user:data.user};
}
  
  // Redirect to the home page after successful sign up

  return { status: "success" };
}


export async function signIn(formData: FormData) {
  const supabase = await createClient();
  const credentials = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { data, error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });

  if (error) {
    return { status: error?.message, user: null };
  }

  //check if the user exists
  const { data: existingUser } = await supabase.from("users")
    .select("*")
    .eq("email", credentials?.email)
    .limit(1)
    .single();

    if (!existingUser) {
      const {error : insertError} = await supabase.from("users_profiles").insert({
        email : data?.user.email,
        username : data?.user?.user_metadata?.username });
      if (insertError) {
        return { status: insertError?.message, user: null };
      } 
    }


  // Revalidate the path to update the session
  //revalidatePath("/", "layout");
  
 revalidatePath("/","layout");
  return { status: "success", user: data.user };
}

export async function signOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { status: error?.message };
  }

  // Revalidate the path to update the session
  revalidatePath("/","layout");
  
  // Redirect to the home page after successful sign out
  redirect("/login");
}

export async function forgotPassword(formData: FormData) {
  const supabase = await createClient();
  const origin = (await headers()).get("origin");
  const email = formData.get("email") as string;

  const {  error } = await supabase.auth.resetPasswordForEmail(email, {redirectTo: `${origin}/reset-password`});

  if (error) {
    return { status: error?.message  };
  }

  // Revalidate the path to update the session
  revalidatePath("/","layout");
  
  return { status: "success" };
}

export async function resetPassword(formData: FormData, code : string) {
  const supabase = await createClient();

  const {error : codeError}= await supabase.auth.exchangeCodeForSession(code)

  if (codeError) {
    return { status: codeError?.message };
  }
  //const newPassword = formData.get("newPassword") as string;

  const { error } = await supabase.auth.updateUser({
    password: formData.get("newPassword") as string}
  );

  if (error) {
    return { status: error?.message };
  }

  // Revalidate the path to update the session
  //revalidatePath("/","layout");
  
  return { status: "success" }; 

}