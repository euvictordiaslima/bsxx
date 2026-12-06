BSX 3.1 — Firebase / administrador único
1. No console https://console.firebase.google.com/project/bsxx-ac151, crie o Cloud Firestore em modo produção.
2. Em Firestore > Regras, cole firestore.rules e publique.
3. Em Authentication > Sign-in method, habilite E-mail/senha. Em Users, crie sua conta administrativa e copie o UID.
4. O único administrador autorizado é victor128w@gmail.com, UID Xjj2JnLt0CfUtE34DnkGMm7ZrD12. Não é necessário criar a coleção admins. Para trocar o administrador, altere o UID em firebase.js e firestore.rules e publique as regras novamente.
5. Sirva a pasta por HTTP/HTTPS (ex.: VS Code Live Server ou Firebase Hosting). Não abra por file://. Entre pelo botão ENTRAR.
6. Cadastre equipes, jogadores, desafios e partidas reais. Nenhum dado de exemplo é importado do navegador. O documento bsx/public é criado na primeira gravação.
Visitantes leem os dados públicos; apenas administradores alteram registros. Não cadastre dados pessoais sem autorização. Analytics está integrado, mas desativado até consentimento (interface de consentimento ainda não implementada). Pontos individuais não são inferidos do placar coletivo; ficam zero até implementar lançamento individual. Banco usa um documento compartilhado, adequado a uma fase inicial, com limite Firestore de 1 MiB por documento. Não é uma arquitetura final de grande escala. Não houve teste com o projeto Firebase real.
