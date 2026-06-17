import NextAuth, { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

const ADMIN_EMAILS = ["shyamdarji1604@gmail.com", "professor@example.com"];

export const authOptions: NextAuthConfig = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }
        
        await connectToDatabase();
        
        const user = await User.findOne({ email: credentials.email });
        if (!user || !user.password) {
          throw new Error("No user found with this email");
        }
        
        const isPasswordCorrect = await bcrypt.compare(
          credentials.password as string,
          user.password
        );
        
        if (!isPasswordCorrect) {
          throw new Error("Incorrect password");
        }
        
        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        await connectToDatabase();
        
        const existingUser = await User.findOne({ email: user.email });
        
        if (!existingUser) {
          const role = ADMIN_EMAILS.includes(user.email || "") ? "ADMIN" : "STUDENT";
          
          await User.create({
            email: user.email,
            name: user.name,
            image: user.image,
            role: role,
            password: "", // No password for OAuth users
          });
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role || "STUDENT";
        token.id = user.id;
      } else {
        // When not signing in, we might need to refresh the token's role from DB
        // But for performance, we just keep what's in the token.
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role as string;
        (session.user as any).id = token.id as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
  },
  session: {
    strategy: "jwt",
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authOptions);
