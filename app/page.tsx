export const dynamic = "force-dynamic";
export const revalidate = 0;

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";
import { sendWelcomeEmail } from "../lib/email";

async function registerMember(formData: FormData) {
  "use server";

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const room = String(formData.get("room") || "").trim();

  if (!name || !email) {
    throw new Error("Name and email are required");
  }

  const existing = await prisma.rewardMember.findUnique({
    where: { email },
  });

  if (existing) {
    await prisma.rewardMember.update({
      where: { email },
      data: {
        name,
        phone: phone || null,
        room: room || null,
      },
    });
  } else {
    await prisma.rewardMember.create({
      data: {
        name,
        email,
        phone: phone || null,
        room: room || null,
        points: 100,
      },
    });

    try {
      await sendWelcomeEmail(name, email);
      console.log(`Welcome email sent to ${email}`);
    } catch (error) {
      console.error("Email sending failed:", error);
    }
  }

  console.log("FORM SUBMITTED:", { name, email, phone, room });
  revalidatePath("/");
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-yellow-400">
            Federal Hotel Kalgoorlie
          </p>

          <h1 className="max-w-5xl text-6xl font-black leading-none md:text-8xl">
            Federal Rewards
          </h1>

          <p className="mt-8 max-w-3xl text-xl text-gray-300">
            Earn rewards every time you stay, dine and visit. Receive exclusive
            member offers, food and beverage specials, birthday rewards and
            future accommodation benefits.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#join"
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black transition hover:scale-105"
            >
              Join Now
            </a>

            <a
              href="#benefits"
              className="rounded-xl border border-white px-8 py-4 font-bold text-white"
            >
              View Benefits
            </a>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section
        id="benefits"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <h2 className="text-5xl font-black">
          Why Join?
        </h2>

        <p className="mt-4 max-w-3xl text-lg text-gray-600">
          Become a Federal Rewards member and unlock benefits designed for
          regular guests.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border p-8 shadow-sm">
            <div className="text-5xl">🎁</div>
            <h3 className="mt-4 text-2xl font-bold">
              100 Welcome Points
            </h3>
            <p className="mt-2 text-gray-600">
              Instantly receive 100 points when you join.
            </p>
          </div>

          <div className="rounded-3xl border p-8 shadow-sm">
            <div className="text-5xl">🍺</div>
            <h3 className="mt-4 text-2xl font-bold">
              Member Specials
            </h3>
            <p className="mt-2 text-gray-600">
              Access exclusive food, beverage and accommodation offers.
            </p>
          </div>

          <div className="rounded-3xl border p-8 shadow-sm">
            <div className="text-5xl">🎂</div>
            <h3 className="mt-4 text-2xl font-bold">
              Birthday Rewards
            </h3>
            <p className="mt-2 text-gray-600">
              Enjoy bonus rewards during your birthday month.
            </p>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section
        id="join"
        className="bg-gray-100 py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-5xl font-black">
              Join Federal Rewards
            </h2>

            <p className="mt-5 text-lg text-gray-600">
              Register using your email address and receive your welcome
              points instantly.
            </p>

            <div className="mt-8 rounded-3xl bg-black p-8 text-white">
              <div className="text-sm uppercase tracking-widest text-yellow-400">
                Welcome Bonus
              </div>

              <div className="mt-2 text-7xl font-black text-yellow-400">
                100
              </div>

              <div className="text-lg">
                Reward Points
              </div>

              <p className="mt-4 text-gray-300">
                New members automatically receive a welcome email and bonus
                points.
              </p>
            </div>
          </div>

          <form
            action={registerMember}
            className="rounded-3xl bg-white p-8 shadow-xl"
          >
            <h3 className="text-3xl font-bold">
              Create Account
            </h3>

            <div className="mt-6 space-y-4">
              <input
                name="name"
                required
                placeholder="Full Name"
                className="w-full rounded-xl border p-4"
              />

              <input
                name="email"
                type="email"
                required
                placeholder="Email Address"
                className="w-full rounded-xl border p-4"
              />

              <input
                name="phone"
                placeholder="Phone Number"
                className="w-full rounded-xl border p-4"
              />

              <input
                name="room"
                placeholder="Room Number"
                className="w-full rounded-xl border p-4"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-black py-4 text-lg font-bold text-white"
              >
                Join Federal Rewards
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}