import { Resend } from "resend";

export async function GET() {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const result = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "rasikabandara94@gmail.com",
    subject: "Federal Rewards Test",
    html: "<h1>Test Email</h1>",
  });

  return Response.json(result);
}