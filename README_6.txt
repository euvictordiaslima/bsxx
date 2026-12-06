BSX 6 — atualização sobre 5.1
1. Faça backup dos arquivos e das regras existentes. Não apague o banco.
2. Revise e teste firestore.rules no simulador/emulador Firebase antes de publicar.
3. Publique as regras no console do projeto bsxx-ac151.
4. Abra index.html pelo Live Server. Teste com admin e uma conta comum.
5. Para hospedagem Spark: instale Node.js, execute npx firebase-tools login e npx firebase-tools deploy --only hosting (na pasta extraída). Publique regras separadamente após revisão.
Aparência: painel administrativo, Personalizar aparência. URL HTTPS de imagem/GIF existente; não há upload de GIF nem garantia de disponibilidade de hospedagem externa. Prévia local; salvar aplica globalmente. Suspensão impede operações protegidas, não desativa Authentication. Perfis são públicos, limite de 200 na consulta atual. Não inclui listagem de todas as contas Auth. Chat global existente, não chat privado ou de equipe. Temporadas, convites e notificações avançadas ainda pendentes. Não testado contra Firebase real; sintaxe JS verificada.
