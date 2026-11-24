import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    // Dibuat saat request, bukan saat build, supaya build tidak gagal tanpa RESEND_API_KEY
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, message } = await req.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return new Response(JSON.stringify({ error: "Invalid payload" }), { status: 400 });
    }

    // tujuan & pengirim dari env
    const to = process.env.CONTACT_TO!;
    const from =
      process.env.CONTACT_FROM || "Velgrynd <onboarding@resend.dev>"; // aman untuk test awal

    await resend.emails.send({
      from,
      to,
      subject: `Portfolio message from ${name}`,
      replyTo: email, // <<<<<< inilah yang benar
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to send" }), { status: 500 });
  }
}
