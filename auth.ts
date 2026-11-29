import NextAuth from "next-auth";
import "dotenv/config";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "./lib/prisma";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { SignInObject } from "./lib/zod";
import { comparePassword } from "./lib/funct";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "online",
          response_type: "code",
        },
      },
    }),
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        try {
          const { email, password } = credentials;
          console.log(email, password);

          const result = await SignInObject.safeParseAsync({ email, password });

          if (result.error) {
            throw new Error("Invalid Credentials!");
          }

          const user = await prisma.user.findUnique({
            where: {
              email: email as string,
            },
          });

          const isMatch = await comparePassword(
            password as string,
            user?.password as string,
          );

          if (!isMatch || !user) {
            throw new Error("Invalid Credentials!");
          }
          console.log(isMatch, user);
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            createdAt: user.createdAt,
          };
        } catch (err) {
          console.error(err);
          return null;
        }
      },
    }),
  ],
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user, account }) {
      console.log(user, "from jwt");
      console.log(token, "from jwt");

      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.image = user.image;
      }
      console.log(token, "after reins");

      return token;
    },
    async session({ session, user, token }) {
      if (token) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  debug: true,
});
