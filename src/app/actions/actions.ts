"use server"

import {  generateObject } from "ai";
import { systemConvertUrlToPrompt, systemBuilder, schema, google } from "./config";
import z from "zod";

async function createPrompt(urlParam: string): Promise<{ prompt?: string; status?: number; error?: any }> {
  try {
    if (!urlParam || urlParam.trim().length === 0) throw new Error("URL param can't be empty");

   if(!process.env.GOOGLE_GENERATIVE_AI_API_KEY){
        throw Error("No api key bruh")
    }


    const { object } = await generateObject({
      model: google("gemini-2.0-flash"),
      prompt: urlParam,
      schema : z.object({
         prompt : z.string().describe("a simple prompt")
      }),
      system: systemConvertUrlToPrompt,
    });

    return { prompt: object.prompt };
  } catch (er) {
    console.error("createPrompt error:", er);
    return { status: 500, error: er };
  }
}

export async function generateUI(promptUrl: string) {
  try {
    if (!promptUrl || promptUrl.trim().length === 0) throw new Error("Input URL cannot be empty");

    const { prompt, status, error } = await createPrompt(promptUrl);

    if (status) throw error;

    if (!prompt) throw new Error("Prompt generation failed");
    const ui = await generateObject({
      model: google("gemini-2.5-flash"),
      prompt,
      system: systemBuilder,
      schema,
    });

    return { results: ui.object };
  } catch (error) {
    console.error("generateUI error:", error);
    return { status: 500, error };
  }
}
