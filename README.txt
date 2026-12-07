BSX 4.0 Comunidade
1. Faça backup do projeto e dos dados existentes. Publique firestore.rules no Firebase Console antes de abrir a nova versão. As coleções teams e players são criadas automaticamente; bsx/public mantém os registros antigos e partidas oficiais.
2. Authentication: habilite Email/senha. O UID administrativo continua o mesmo. Não coloque senhas no código.
3. Abra index.html pelo Live Server ou hospedagem HTTPS. Cadastro, login e recuperação usam Firebase Authentication.
4. Cada usuário comum possui uma equipe identificada pelo UID. Logos JPEG reduzidos a 192px ficam no Firestore, sem Cloud Storage. Jogadores são desativados em vez de excluídos para preservar histórico.
5. Plano Spark: sujeito às cotas gratuitas do Firebase; não exige Storage ou funções pagas. Não há garantia de capacidade ilimitada.
6. Teste com duas contas comuns e uma admin: criação, edição própria, tentativa de edição cruzada, partida oficial e recuperação de senha. Testes reais não executados nesta entrega.
