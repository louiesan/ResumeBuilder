import { hashPassword } from "@/lib/funct";
import prisma from "@/lib/prisma";
import { RegisterObject } from "@/lib/zod";
import { NextRequest } from "next/server";

export const POST = async (request: NextRequest) => {
  const { name, email, password } = await request.json();

  const isSafe = await RegisterObject.safeParseAsync({ email, name, password });

  if (isSafe.error) {
    return new Response(JSON.stringify({ msg: isSafe.error }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const existUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });
  if (existUser) {
    return new Response(JSON.stringify({ msg: "Email Already Exists!" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });
  return new Response(JSON.stringify(user), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
