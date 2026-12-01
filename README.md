Controle de Despesas
Nome do aplicativo
Controle de Despesas — Minhas Finanças
Finalidade
Aplicativo móvel acadêmico para registrar despesas, organizá-las por categoria e acompanhar os gastos cadastrados.
Funcionalidades implementadas
- Cadastro de despesa com descrição, valor e categoria.
- Validação dos campos obrigatórios e do valor informado.
- Listagem de despesas usando FlatList.
- Edição e exclusão de registros, com confirmação antes de excluir.
- Exibição do total e da quantidade de despesas cadastradas.
- Gráfico circular (pizza) que agrupa os valores por categoria e atualiza após alterações na lista.
- Interface desenvolvida com React Native e TypeScript.
Mecanismo de persistência
Ainda não implementado. Os registros ficam no estado da aplicação (useState) e são mantidos apenas em memória. Ao encerrar ou reiniciar o aplicativo, as despesas são perdidas. Para cumprir o requisito de persistência da atividade, é necessário integrar armazenamento local, como AsyncStorage ou SQLite.
Recurso nativo implementado
Ainda não há recurso nativo do dispositivo integrado. O gráfico circular é um recurso visual da aplicação e não conta como recurso nativo. Para cumprir esse requisito, deve ser integrado um recurso como câmera, galeria, notificações locais, biometria ou compartilhamento nativo.
Instalação e execução
Requisitos: Node.js e npm instalados.
1. Extraia o projeto e abra o terminal na pasta que contém package.json.
2. Instale as dependências:npm install
3. Inicie o Expo:npx expo start
4. Siga as instruções exibidas no terminal para abrir o aplicativo no dispositivo ou emulador compatível.
Bibliotecas adicionais utilizadas
- react-native-svg — renderização vetorial utilizada no gráfico circular.
- expo e expo-status-bar — ambiente e barra de status do Expo.
Observação
Este README descreve o estado atual do projeto. A persistência dos registros e a integração de um recurso nativo precisam ser implementadas antes da entrega caso sejam exigidas pela avaliação.
