import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function triageSupportTicket(ticket: string) {
  const res = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20240620",
    max_tokens: 512,
    messages: [{ role: "user", content: ticket }],
  });
  return res;
}

export async function summarizeInvoice(invoiceText: string) {
  const res = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [{ role: "user", content: invoiceText }],
  });
  return res.choices[0]?.message?.content;
}
