import type { APIRoute } from 'astro';

export const prerender = false;

// Old cached pages may still request this endpoint. Never fetch or cache a forecast.
export const GET: APIRoute = () => new Response(null, {
  status: 410,
  headers: { 'Cache-Control': 'no-store' }
});
