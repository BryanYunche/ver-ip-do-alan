// A Vercel preenche estes cabeçalhos com o IP real de quem fez a requisição.
export function GET(request) {
  const ip =
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    null;

  return Response.json(
    { ip },
    { status: ip ? 200 : 500, headers: { 'Cache-Control': 'no-store' } },
  );
}
