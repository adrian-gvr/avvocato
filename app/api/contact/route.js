export async function POST(req) {
  const data = await req.json();

  console.log("Nuovo messaggio:", data);

  return Response.json({ ok: true });
}
