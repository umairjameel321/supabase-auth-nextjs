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
// USER LOG IN
export async function signUp(formData: FormData) {
  const supabase = await createClient();
  const credentials = {
    username: formData.get("username")as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    role : formData.get("role") as string,
  }

  console.log(credentials , "data user")


  const { data, error } = await supabase.auth.signUp(
    {
      email: credentials.email,
      password: credentials.password,
      options: {
        data: {
          username: credentials.username,
          role : credentials.role,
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
// REGISTER COMPANY
export async function signUpCompany(formData: FormData) {
  const supabase = await createClient();
  console.log(formData, "formdata")
  const credentials = {
    username: formData.get("username")as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    role : formData.get("role") as string,
  }

  console.log(credentials , "data user")


  const { data, error } = await supabase.auth.signUp(
    {
      email: credentials.email,
      password: credentials.password,
      options: {
        data: {
          username: credentials.username,
          role : credentials.role,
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

//USER LOG IN
export async function signIn(formData: FormData) { 
  // USER SIGN-IN
  const supabase = await createClient();

  // Step 1: Extract email & password
  const credentials = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  // Step 2: Fetch role from user_roles first
  const { data: roleData, error: roleError } = await supabase
    .from("user_roles")
    .select("Email, role")
    .eq("Email", credentials.email)
    .single();

  if (roleError || !roleData) {
    return { status: "No role found. Contact admin.", user: null };
  }

  // Step 3: Allow login only if role = "user"
  if (roleData.role === "user") {
    // Attempt login only when the role is 'user'
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    if (error) {
      return { status: "Invalid email or password", user: null };
    }

    // Step 4: Check if user exists in users table
    const { data: existingUser, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("email", credentials.email)
      .single();

    if (userError || !existingUser) {
      return { status: "User not found in users table", user: null };
    }

    // Step 5: If everything is okay → success
    // revalidatePath("/", "layout");
    redirect("/user/findwork");
    return { status: "success", user: data.user };
  } else {
    return {
      status: "Unauthorized: Only 'user' role is allowed to login",
      user: null,
    };
  }
}

// compnay log in
export async function signInCompany(formData: FormData) { 
  
  const supabase = await createClient();

  // Step 1: Extract email & password
  const credentials = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  // Step 2: Fetch role from user_roles first
  const { data: roleData, error: roleError } = await supabase
    .from("user_roles")
    .select("Email, role")
    .eq("Email", credentials.email)
    .single();

  if (roleError || !roleData) {
    return { status: "No role found. Contact admin.", user: null };
  }

  // Step 3: Allow login only if role = "user"
  if (roleData.role === "company") {
    // Attempt login only when the role is 'user'
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    if (error) {
      return { status: "Invalid email or password", user: null };
    }

    // Step 4: Check if user exists in users table
    // const { data: existingUser, error: userError } = await supabase
    //   .from("users")
    //   .select("*")
    //   .eq("email", credentials.email)
    //   .single();

    // if (userError || !existingUser) {
    //   return { status: "User not found in users table", user: null };
    // }

    // Step 5: If everything is okay → success
    revalidatePath("/", "layout");
    return { status: "success", user: data.user };
  } else {
    return {
      status: "Unauthorized: Only 'user' role is allowed to login",
      user: null,
    };
  }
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

export async function companysignOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { status: error?.message };
  }

  // Revalidate the path to update the session
  revalidatePath("/","layout");
  
  // Redirect to the home page after successful sign out
  redirect("/company/companyLogin");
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