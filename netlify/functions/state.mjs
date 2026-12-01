import { getStore } from '@netlify/blobs';

const STORE_NAME = 'kolo-fortuny-store';
const STATE_KEY = 'current-state';

export default async (req) => {
    const store = getStore(STORE_NAME);

    if (req.method === 'GET') {
        const saved = await store.get(STATE_KEY, { type: 'json' });
        return new Response(JSON.stringify(saved ?? { participants: [] }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-store',
            },
        });
    }

    if (req.method === 'PUT') {
        try {
            const body = await req.json();
            await store.setJSON(STATE_KEY, body);
            return new Response(JSON.stringify(body), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                },
            });
        } catch (_) {
            return new Response(JSON.stringify({ error: 'Nieprawidłowy JSON' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
            });
        }
    }

    return new Response('Method Not Allowed', { status: 405 });
};