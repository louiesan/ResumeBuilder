import { aiRateLimiter } from "@/actions/serverAction";
import { NextRequest } from "next/server";
import OpenAi from "openai";
import toast from "react-hot-toast";

const messages: OpenAi.Chat.ChatCompletionMessageParam[] = [
  {
    role: "system" as const,
    content: `You are an expert resume writer specializing in ATS-optimized resumes.
              Rules:
              - Never invent facts.
              - Never add technologies, achievements, or metrics.
              - Preserve the original meaning.
              - Improve grammar and clarity.
              - Use professional language.
              - Use strong action verbs.
              - Return only the improved text.
              - No explanations.
              - No markdown.`,
  },

  {
    role: "user" as const,
    content: "I worked on a website and fixed bugs.",
  },
  {
    role: "assistant" as const,
    content:
      "Maintained and improved a web application by resolving software issues and implementing enhancements that contributed to a more reliable user experience.",
  },

  {
    role: "user" as const,
    content: "Built a weather app using React and an API.",
  },
  {
    role: "assistant" as const,
    content:
      "Developed a responsive weather application using React that retrieves and displays real-time weather data through a REST API, delivering an intuitive user experience.",
  },
];

const ai = new OpenAi({
  baseURL: process.env.AI_URL,
  apiKey: process.env.AI_KEY,
});

export const POST = async (req: NextRequest) => {
  const success = await aiRateLimiter();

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
    return new Response(JSON.stringify({ message: "Rate Limit Exceed!" }), {
      status: 402,
      headers: { "Content-Type": "application/json" },
    });
  }
  const { message } = await req.json();
  console.log(message);

  if (!message || message.length < 3) {
    return new Response(
      JSON.stringify({ message: "SHORT MESSAGE OR INVALID MESSAGE" }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  const newMessage = [
    ...messages,
    {
      role: "user" as const,
      content: message as string,
    },
  ];

  try {
    const response = await ai.chat.completions.create({
      messages: newMessage,
      model: process.env.AI_MODEL!,
    });

    const message = response.choices[0].message.content;

    return Response.json(
      { message },
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (err) {
    return Response.json(
      { err },
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};
