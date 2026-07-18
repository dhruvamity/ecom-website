"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      email: formData.email,
      password: formData.password,
      isRegister: !isLogin ? "true" : "false",
      firstName: formData.firstName,
      lastName: formData.lastName,
    });

    setIsLoading(false);

    if (res?.error) {
      setError("Invalid credentials or registration failed.");
    } else {
      router.push("/account");
      router.refresh();
    }
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-margin-mobile md:px-margin-desktop py-stack-lg">
      <div className="bg-surface-container-lowest w-full max-w-md rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(119,87,77,0.08)] border border-surface-variant/30">
        <h1 className="font-display-md text-display-md text-primary text-center mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="text-center font-body-sm text-on-surface-variant mb-8">
          {isLogin ? "Login to access your orders and saved addresses." : "Join the Dhenuh family for exclusive benefits."}
        </p>

        {error && (
          <div className="bg-error/10 text-error p-3 rounded-lg mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">First Name</label>
                <input required={!isLogin} name="firstName" value={formData.firstName} onChange={handleInputChange} type="text" className="w-full bg-surface-container-low border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 text-on-surface outline-none transition-all" placeholder="First" />
              </div>
              <div className="flex-1">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Last Name</label>
                <input required={!isLogin} name="lastName" value={formData.lastName} onChange={handleInputChange} type="text" className="w-full bg-surface-container-low border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 text-on-surface outline-none transition-all" placeholder="Last" />
              </div>
            </div>
          )}
          
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Email Address</label>
            <input required name="email" value={formData.email} onChange={handleInputChange} type="email" className="w-full bg-surface-container-low border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 text-on-surface outline-none transition-all" placeholder="Enter your email" />
          </div>
          
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Password</label>
            <input required name="password" value={formData.password} onChange={handleInputChange} type="password" className="w-full bg-surface-container-low border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 text-on-surface outline-none transition-all" placeholder="Enter your password" />
          </div>
          
          {isLogin && (
            <div className="flex justify-end">
              <a href="#" className="font-label-sm text-label-sm text-secondary hover:underline">Forgot Password?</a>
            </div>
          )}

          <button disabled={isLoading} type="submit" className="w-full bg-primary text-on-primary font-title-md py-4 rounded-full mt-4 hover:bg-primary/90 transition-all shadow-md active:scale-95 disabled:opacity-50">
            {isLoading ? "Processing..." : (isLogin ? "Login" : "Sign Up")}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-outline-variant pt-6">
          <p className="font-body-sm text-on-surface-variant">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={() => setIsLogin(!isLogin)} className="text-secondary font-bold ml-2 hover:underline">
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}
