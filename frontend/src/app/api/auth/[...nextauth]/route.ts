import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        isRegister: { label: "Is Register", type: "text" },
        firstName: { label: "First Name", type: "text" },
        lastName: { label: "Last Name", type: "text" }
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const isRegister = credentials.isRegister === "true";
        const endpoint = isRegister ? "/auth/register" : "/auth/login";
        
        const payload = isRegister ? {
          email: credentials.email,
          password: credentials.password,
          firstName: credentials.firstName,
          lastName: credentials.lastName
        } : {
          email: credentials.email,
          password: credentials.password
        };

        const res = await fetch(`http://localhost:3001${endpoint}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const data = await res.json();
          // data should contain access_token and user info
          if (data && data.access_token) {
            return {
              id: data.user.id,
              name: `${data.user.firstName || ''} ${data.user.lastName || ''}`.trim(),
              email: data.user.email,
              accessToken: data.access_token,
            };
          }
        }
        
        // Return null if user data could not be retrieved
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as any).accessToken;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      (session as any).accessToken = token.accessToken;
      if (session.user) {
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET || "SUPER_SECRET_NEXTAUTH_KEY_REPLACE_IN_PROD",
});

export { handler as GET, handler as POST };
