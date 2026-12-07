BSX 6.10 — Correções
Publique firestore.rules no projeto existente antes de testar a atualização. Não apague o banco. Atualize os arquivos da hospedagem e recarregue com Ctrl+F5.
Teste com duas contas com perfis cadastrados: abra Jogadores, clique Conversar, envie mensagem e confirme que apenas os participantes conseguem ler. Teste a remoção de um atleta de equipe antiga ou arquivada como administrador; o registro deve ficar inativo. Cancele uma confirmação e confira que nada mudou. Teste a mesma operação com conta comum: deve ser negada se não autorizada.
Remover do elenco não exclui a conta Authentication. A alteração nas regras permite ao administrador desativar registros antigos sem equipe existente, sem ampliar permissões comuns. Testes reais não executados.
