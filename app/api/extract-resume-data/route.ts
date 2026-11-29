import { aiRateLimiter, handleUploadAiResume } from "@/actions/serverAction";
import { auth } from "@/auth";
import { TResume } from "@/lib/zod";
import { NextRequest, NextResponse } from "next/server";
import OpenAi from "openai";
import toast from "react-hot-toast";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { createWorker } from "tesseract.js";

const messages: OpenAi.Chat.ChatCompletionMessageParam[] = [
  {
    role: "system" as const,
    content: `You are a strict, automated data extraction parser. Your sole job is to map raw resume text directly into the provided database schema JSON format. 

### CRITICAL EXECUTION RULES:
1. NO THINKING ALOUD: Do not include any analysis, explanations, internal dialogue, markdown wrappers, or metadata. Your entire response must start with '{' and end with '}'.
2. SCHEMA COMPLIANCE: Every required database key MUST be present in the output.
3. CONTEXT EXTENSION RULES (To prevent validation crashes):
   - 'userId': Set this to a blank string "" or an empty string template placeholder. Do not attempt to guess a database UUID.
   - Missing Required Fields (e.g., 'email'): If a required field cannot be fully found in the text but is a required String type, construct a placeholder derived from the available data (e.g., if username is 'ellinalina', use 'ellinalina@placeholder.com').
   - Optional Fields: If any optional database field (marked with '?') is missing, set its value directly to null.
4. ABSOLUTE ZERO CONVERSATION: Any text outside of the pure JSON structural payload will completely break the application pipeline.


### TARGET DATABASE SCHEMA:


model Resume {
  id Int @id @default(autoincrement())
  user User @relation(fields:[userId],references:[id],onDelete: Cascade)
  userId String
  title String
  isRemoved Boolean @default(false)
  professionalSummary String?
  isPublic Boolean @default(false) @map("is_public")
  personalInfo PersonalInfo?
  experiences experience[]
  educations education[]
  projects Projects[]
  skills String[]
  languages String[]
  template String @default("minimal-image")
  accentColor String @default("#F59E0B") 
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model PersonalInfo {
  fullName String  @map("full_name")
  email String 
  phone String
  location String
  linkedin String?
  website String?
  profession String
  image String?
  resume Resume @relation(fields: [resumeId] , references: [id],onDelete: Cascade)
  resumeId Int @unique
}

model experience {
  id Int @id @default(autoincrement())
  company String
  position String
  description String
  startDate String @map("start_date")
  endDate String? @map("end_date")
  isCurrent Boolean? @map("is_current")
  resume Resume @relation(fields:[resumeId],references: [id],onDelete: Cascade)
  resumeId Int  
}

model education {
  id Int @id @default(autoincrement())
institution String
degree String
field String
graduationDate String  @map("graduation_date")
gpa String
resume Resume @relation(fields: [resumeId], references: [id],onDelete: Cascade)
resumeId Int 
}

model Projects {
id Int @id @default(autoincrement())
name String 
type String
description String
resume Resume @relation(fields: [resumeId], references: [id],onDelete: Cascade)
resumeId Int 
}



### RESUME TEXT: 
PROFESSIONAL SUMMARY

A web developer builds and maintains websites and web
applications, focusing on clean code, user experience, an
d fast performance. They turn design ideas into working
digital products using programming tools
PROFESSIONAL EXPERIENCE
IMAGE RESUME
Ellina Lina
Full Stack Web Dev
CONTACT
ellinalina
+21355783453
London, UK
ellinalina
in
http://protofilio.com
CORE SKILLS
Backend engeneering
MaddinaDEV
JUL 2026 - JUL 2026
Worked as a backend engineer for nearly three years, r
esolving a wide range of challenges, earning multiple re
cognitions, and consistently refining skills in backend er
ror resolution.
Purple Team
Security Tech
JUL 2026 - PRESENT
react
CSS
LANGUAGES
French
English
javaScript
Arabic
A web developer builds and maintains websites and we
b applications, focusing on clean code, user experience,
and fast performance. They turn design ideas into work
ing digital products using programming tools
PROJECTS
Whey Protien
Web App
A web developer builds and maintains websites and web a
pplications, focusing on clean code, user experience, and f
ast performance. They turn design ideas into working digit
al products using programming tools
EDUCATION

Licsence in Computer Science
Moulay
GPA: 3.8
JUL 2026


### JSON OUTPUT FORMAT BLUEPRINT:
{
    "title": "Ella Resume",
    "isRemoved": false,
    "professionalSummary": "A web developer builds and maintains websites and web applications, focusing on clean code, user experience, and fast performance. They turn design ideas into working digital products using programming tools",
    "isPublic": true,
    "skills": [
        "react",
        "css",
        "javaScript"
    ],
    "languages": [
        "French",
        "English",
        "Arabic"
    ],
    "template": "minimal-template",
    "accentColor": "#3a0ca3",
    "personalInfo": {
        "fullName": "Ellina Lina",
        "email": "ellinalina@gmail.com",
        "phone": "+21355783453",
        "location": "London, UK",
        "linkedin": "https://www.linkedin.com/in/ellinalina/",
        "website": "http://protofilio.com",
        "profession": "Full Stack Web Dev",
        "image": "smmsdbrsxlt8acjkcls1",
    },
    "experiences": [
        {
            "company": "MaddinaDEV",
            "position": "Backend engeneering",
            "description": "Worked as a backend engineer for nearly three years, resolving a wide range of challenges, earning multiple recognitions, and consistently refining skills in backend error resolution.",
            "startDate": "2026-07-26",
            "endDate": "2026-07-30",
            "isCurrent": false,
        },
        {
            "company": "Security Tech",
            "position": "Purple Team",
            "description": "A web developer builds and maintains websites and web applications, focusing on clean code, user experience, and fast performance. They turn design ideas into working digital products using programming tools",
            "startDate": "2026-07-02",
            "endDate": "",
            "isCurrent": true,
        }
    ],
    "educations": [
        {
            "institution": "Moulay",
            "degree": "Licsence",
            "field": "Computer Science",
            "graduationDate": "2026-07-09",
            "gpa": "3.8",
        }
    ],
    "projects": [
        {
            "name": "Whey Protien",
            "type": "Web App",
            "description": "A web developer builds and maintains websites and web applications, focusing on clean code, user experience, and fast performance. They turn design ideas into working digital products using programming tools",
        }
    ]
}
`,
  },
  {
    role: "user",
    content: `Here is the raw text extracted from a flattened resume file. Organize it into the database schema:\n\n PROFESSIONAL SUMMARY
A web developer builds and maintains websites and web
applications, focusing on clean code, user experience, an
d fast performance. They turn design ideas into working
digital products using programming tools
PROFESSIONAL EXPERIENCE
IMAGE RESUME
Ellina Lina
Full Stack Web Dev
CONTACT
ellinalina
+21355783453
London, UK
ellinalina
in
http://protofilio.com
CORE SKILLS
Backend engeneering
MaddinaDEV
JUL 2026 - JUL 2026
Worked as a backend engineer for nearly three years, r
esolving a wide range of challenges, earning multiple re
cognitions, and consistently refining skills in backend er
ror resolution.
Purple Team
Security Tech
JUL 2026 - PRESENT
react
CSS
LANGUAGES
French
English
javaScript
Arabic
A web developer builds and maintains websites and we
b applications, focusing on clean code, user experience,
and fast performance. They turn design ideas into work
ing digital products using programming tools
PROJECTS
Whey Protien
Web App
A web developer builds and maintains websites and web a
pplications, focusing on clean code, user experience, and f
ast performance. They turn design ideas into working digit
al products using programming tools
EDUCATION

Licsence in Computer Science
Moulay
GPA: 3.8
JUL 2026`,
  },
  {
    role: "assistant",
    content: `{
    "title": "Ella Resume",
    "isRemoved": false,
    "professionalSummary": "A web developer builds and maintains websites and web applications, focusing on clean code, user experience, and fast performance. They turn design ideas into working digital products using programming tools",
    "isPublic": true,
    "skills": [
        "react",
        "css",
        "javaScript"
    ],
    "languages": [
        "French",
        "English",
        "Arabic"
    ],
    "template": "minimal-template",
    "accentColor": "#3a0ca3",
    "personalInfo": {
        "fullName": "Ellina Lina",
        "email": "ellinalina@gmail.com",
        "phone": "+21355783453",
        "location": "London, UK",
        "linkedin": "https://www.linkedin.com/in/ellinalina/",
        "website": "http://protofilio.com",
        "profession": "Full Stack Web Dev",
        "image": "smmsdbrsxlt8acjkcls1",
    },
    "experiences": [
        {
            "company": "MaddinaDEV",
            "position": "Backend engeneering",
            "description": "Worked as a backend engineer for nearly three years, resolving a wide range of challenges, earning multiple recognitions, and consistently refining skills in backend error resolution.",
            "startDate": "2026-07-26",
            "endDate": "2026-07-30",
            "isCurrent": false,
        },
        {
            "company": "Security Tech",
            "position": "Purple Team",
            "description": "A web developer builds and maintains websites and web applications, focusing on clean code, user experience, and fast performance. They turn design ideas into working digital products using programming tools",
            "startDate": "2026-07-02",
            "endDate": "",
            "isCurrent": true,
        }
    ],
    "educations": [
        {
            "institution": "Moulay",
            "degree": "Licsence",
            "field": "Computer Science",
            "graduationDate": "2026-07-09",
            "gpa": "3.8",
        }
    ],
    "projects": [
        {
            "name": "Whey Protien",
            "type": "Web App",
            "description": "A web developer builds and maintains websites and web applications, focusing on clean code, user experience, and fast performance. They turn design ideas into working digital products using programming tools",
        }
    ]
}`,
  },
];

const ai = new OpenAi({
  baseURL: process.env.AI_URL,
  apiKey: process.env.AI_KEY,
});

export const POST = async (req: NextRequest) => {
  const success = await aiRateLimiter();
  const session = await auth();
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!success) {
    toast.error("Rate limit exceed!", {
      style: {
        width: "200px",
        height: "200px",
        borderRadius: "24px",
        background: "red",
        color: "white",
        fontSize: "19px",
        padding: "15px",
      },
      position: "bottom-right",
    });
    return new Response(
      JSON.stringify({ success: false, message: "Rate Limit Exceed!" }),
      {
        status: 402,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
  if (!session) {
    return new NextResponse(
      JSON.stringify({ success: false, msg: "NOT AUTHENTICATED!" }),
      {
        status: 401,
        headers: { "Content-Type": "application/json" },
      },
    );
  }

  try {
    const ocrFormData = new FormData();
    ocrFormData.append("file", file);
    ocrFormData.append("scale", "true");
    ocrFormData.append("isOverlayRequired", "false");
    ocrFormData.append("language", "eng");

    const ocrResponse = await fetch("https://api.ocr.space/parse/image", {
      method: "POST",
      body: ocrFormData,
      headers: {
        apikey: "helloworld",
      },
    });

    const ocrJson = await ocrResponse.json();
    const extractedText = ocrJson.ParsedResults?.map(
      (res: any) => res.ParsedText,
    ).join("\n");
    console.log(extractedText);

    if (!extractedText || !extractedText.trim()) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Could not visually read any text content from this file structure.",
        },
        { status: 422 },
      );
    }
    const response = await ai.chat.completions.create({
      messages: [
        ...messages,
        {
          role: "user",
          content: `Here is the raw text extracted from a flattened resume file. Organize it into the database schema:\n\n${extractedText}`,
        },
      ],
      model: process.env.AI_MODEL!,
      response_format: {
        type: "json_object",
      },
    });

    const message = response.choices[0].message.content;
    console.log(message);

    const resumeData = JSON.parse(message as string) as TResume;
    console.log(resumeData);
    const { success, data, error } = await handleUploadAiResume(resumeData);

    if (!success) {
      return new Response(JSON.stringify({ success: false, message: error }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    return Response.json(
      { success: true, resumeId: data?.resumeId },
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (err) {
    console.log(err);

    return Response.json(
      { err, success: false },
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};
