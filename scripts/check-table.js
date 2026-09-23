// Verify Supabase events table exists
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const ANON_KEY = process.env.SUPABASE_ANON_KEY || '';

async function main() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events?select=id&limit=1`, {
    headers: {
      'apikey': ANON_KEY,
      'Authorization': `Bearer ${ANON_KEY}`
    }
  });
  console.log('Status:', res.status);
  if (res.status === 200) {
    console.log('Table EXISTS and accessible');
    const data = await res.json();
    console.log('Data:', data);
  } else if (res.status === 404) {
    console.log('Not found - may need to retry');
    const body = await res.text();
    console.log('Body:', body);
  }
}

main();
