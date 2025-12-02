export async function sendconfirmationEmail(email: string, token: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${(globalThis as any).process?.env?.NEXT_PUBLIC_RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "contato@doubledev.com.br",   // Replace with your verified sender email
      to: [email],
      subject: "Confirm your email",
      html: `<p>Please confirm your email by clicking <a href="https://your-website.com/confirm?token=${token}">here</a>.</p>`,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to send confirmation email");
  }

  return res.json();
}