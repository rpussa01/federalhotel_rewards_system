import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(name: string, email: string) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("Missing RESEND_API_KEY in .env.local");
  }

  const result = await resend.emails.send({
    from: "Federal Hotel Rewards <onboarding@resend.dev>",
    to: email,
    subject: "🎉 Welcome to Federal Rewards",
    html: `
      <div style="background:#f5f5f5;padding:40px 20px;font-family:Arial,sans-serif;">
        <div style="max-width:650px;margin:auto;background:white;border-radius:20px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.1);">
          <div style="background:#111;padding:50px 40px;text-align:center;">
            <h1 style="color:#d4af37;font-size:42px;margin:0;">
              Federal Rewards
            </h1>
            <p style="color:#ffffff;margin-top:10px;font-size:18px;">
              Federal Hotel Kalgoorlie
            </p>
          </div>

          <div style="padding:40px;">
            <h2 style="font-size:32px;color:#111;">
              Welcome, ${name}! 🎉
            </h2>

            <p style="font-size:18px;color:#555;line-height:1.8;">
              Thank you for joining Federal Rewards. Your account has been successfully created.
            </p>

            <div style="background:#fff8e1;border:2px solid #d4af37;border-radius:16px;padding:25px;margin:30px 0;text-align:center;">
              <p style="margin:0;font-size:16px;color:#666;">Welcome Bonus</p>

              <h2 style="font-size:64px;color:#d4af37;margin:10px 0;">100</h2>

              <p style="font-size:18px;font-weight:bold;color:#111;">
                Reward Points Added
              </p>
            </div>

            <h3 style="color:#111;">Your Member Benefits</h3>

            <ul style="line-height:2;color:#555;font-size:16px;">
              <li>🍺 Exclusive member offers</li>
              <li>🍔 Food & beverage specials</li>
              <li>🎂 Birthday rewards</li>
              <li>🏨 Future stay benefits</li>
              <li>🎟 Special promotions and events</li>
            </ul>

            <div style="text-align:center;margin-top:40px;">
              <a
                href="https://your-domain.com"
                style="background:#111;color:white;padding:16px 32px;border-radius:999px;text-decoration:none;font-weight:bold;display:inline-block;"
              >
                View My Rewards
              </a>
            </div>

            <hr style="margin:40px 0;border:none;border-top:1px solid #eee;" />

            <p style="font-size:14px;color:#888;text-align:center;">
              Federal Hotel Kalgoorlie<br/>
              Thank you for choosing to stay with us.
            </p>
          </div>
        </div>
      </div>
    `,
  });

  console.log("RESEND RESULT:", result);
  return result;
}