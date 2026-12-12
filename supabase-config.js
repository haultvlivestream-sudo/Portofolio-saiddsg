(() => {
  const SUPABASE_URL = 'https://kmrntoylduurgyxpjlhw.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_vRcf7htQKQhgGwZkr8L6Fg_A_LNKYrF';

  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('Supabase JS SDK belum dimuat.');
    return;
  }

  window.SUPABASE_CONFIG = {
    url: SUPABASE_URL,
    publishableKey: SUPABASE_PUBLISHABLE_KEY,
    bucket: 'portfolio',
    table: 'site_content',
    rowId: 'main'
  };

  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
})();
    
