export async function sendMail(email: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/mail`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to send mail");
  }

  return data;
}
