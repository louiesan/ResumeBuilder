import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import generatePDF from "@/scripts/puppeteer";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const session = await auth();
    const { resumeId } = await req.json();
    if (!session) {
      return new NextResponse(JSON.stringify({ msg: "NOT AUTHENTICATED!" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const resume = await prisma.resume.findUnique({
      where: {
        id: resumeId,
      },
    });

    if (!resume) {
      return new NextResponse(JSON.stringify({ msg: "NOT FOUND!" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (resume.userId !== session.user?.id) {
      return new NextResponse(JSON.stringify({ msg: "NOT AUTHORIZED!" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const pdfUnitArray = await generatePDF(resume.id, resume.title);
    const pdfBuffer = Buffer.from(pdfUnitArray);
    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment",
      },
    });
  } catch (err) {
    console.log(err);
    return new NextResponse(
      JSON.stringify({ msg: "Something Went Wrong!,Please Try Again later!" }),
      { status: 401, headers: { "Content-Type": "application/json" } },
    );
  }
};
