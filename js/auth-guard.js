// EM js/auth-guard.js

import supabase from './main.js';

// ESTE É O MODO SEO TEMPORÁRIO PARA RASTREAMENTO.
// ELE IGNORA A VERIFICAÇÃO DE SESSÃO E FORÇA A CARGA DA PÁGINA.
// A autenticação REAL será desativada.

async function checkUserSession() {
    
    // --- USUÁRIO FICTÍCIO (MOCK) ---
    // Retorna um objeto "user" que o restante do site espera (loadStats, loadCourseData)
    // O ID é necessário para que a RLS (Segurança) permita a busca de dados.
    const user = {
        id: 'f0000000-0000-0000-0000-000000000001', // ID MOCKADO (Seguro)
        email: 'rastreador@seo.com'
    };
    
    console.log("AVISO: MODO SEO ATIVO. Autenticacao Ignorada para Teste.");
    
    // Você ainda precisa garantir que o Supabase tenha uma sessão (para segurança),
    // mas não vamos verificar se ela é válida.
    
    // Simplesmente retornamos o usuário mockado para que o index.html carregue.
    return user; 
}

const user = await checkUserSession();

export default user;