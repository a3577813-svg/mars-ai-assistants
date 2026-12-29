export const runtime = 'nodejs';

// The paid professional research mode has been discontinued.
export async function POST() {
  return Response.json({error:'Профессиональный режим исследования отключён.'},{status:410});
}
export async function GET() {
  return Response.json({error:'Профессиональный режим исследования отключён.'},{status:410});
}
