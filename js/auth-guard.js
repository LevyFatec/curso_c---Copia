import supabase from './main.js';

async function checkUserSession() {
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error) {
        console.error("Erro ao pegar a sessão:", error);
        return;
    }

    if (!session) {
        console.log("Nenhum usuário logado. Redirecionando para login.");
        
        // CORREÇÃO: O redirecionamento precisa considerar a localização da página.
        // Se a página atual é 'index.html' (na raiz), ela precisa ir para 'html/login.html'.
        // Se a página atual é 'profile.html' (em /html/), ela precisa ir para 'login.html'.
        
        // A forma mais segura é sempre usar um caminho relativo que garanta o acesso:
        
        // Se a página atual não é login, redirecione.
        if (!window.location.pathname.includes('login.html') && 
            !window.location.pathname.includes('register.html') && 
            !window.location.pathname.includes('forgot-password.html')) {
            
            // Verifica se a página atual está na subpasta 'html'
            const isInsideHtmlFolder = window.location.pathname.includes('/html/');
            
            if (isInsideHtmlFolder) {
                // Se a página atual for profile.html, lesson.html, etc., o login está na mesma pasta
                window.location.href = 'login.html'; 
            } else {
                // Se a página atual for index.html (na raiz), o login está em /html/
                window.location.href = 'html/login.html';
            }
        }
        
    } else {
        console.log("Usuário logado:", session.user.email);
        return session.user;
    }
}

const user = await checkUserSession();

export default user;