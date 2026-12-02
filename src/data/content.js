export const lessons = [
  { id: 'pix', title: 'Golpes com Pix', icon: 'swap-horizontal', color: '#16836F', background: '#E7F7F1', summary: 'Confira antes de transferir.', intro: 'Alguém pode se passar por um familiar ou funcionário do banco para pedir dinheiro. A pressa é um sinal de alerta.', tips: ['Confirme pedidos de dinheiro ligando para um número que você já conhece.', 'Confira o nome do recebedor e o valor antes de confirmar.', 'Nunca transfira para uma “conta segura” indicada por telefone.'] },
  { id: 'boleto', title: 'Boletos falsos', icon: 'document-text', color: '#AD7423', background: '#FFF4E3', summary: 'Nem toda cobrança é verdadeira.', intro: 'Um boleto falso pode parecer igual ao original. Confira os dados exibidos pelo banco antes de pagar.', tips: ['Busque a cobrança no aplicativo ou site oficial da empresa.', 'Confira beneficiário, documento e valor na tela de pagamento.', 'Se houver diferença, fale com a empresa por um contato oficial.'] },
  { id: 'whatsapp', title: 'Golpes no WhatsApp', icon: 'chatbubbles', color: '#269268', background: '#E9F7EF', summary: 'Proteja sua conta e suas conversas.', intro: 'Criminosos podem usar a foto de alguém conhecido ou tentar tomar sua conta pedindo um código.', tips: ['Nunca compartilhe códigos recebidos por SMS.', 'Ative a confirmação em duas etapas.', 'Confirme pedidos de dinheiro por outro canal conhecido.'] },
  { id: 'lojas', title: 'Lojas falsas', icon: 'cart', color: '#7860BA', background: '#F1EDFB', summary: 'Compre com mais tranquilidade.', intro: 'Uma oferta muito barata pode levar a uma loja falsa. Aparência bonita não basta para confiar.', tips: ['Desconfie de preços muito abaixo do mercado.', 'Confira o endereço do site e pesquise a empresa.', 'Na dúvida sobre o recebedor, não conclua a compra.'] },
  { id: 'suporte', title: 'Falso suporte técnico', icon: 'headset', color: '#B45309', background: '#FFF7E6', summary: 'Não entregue o controle do aparelho.', intro: 'Golpistas podem fingir que trabalham para um banco e pedir instalação de aplicativo ou acesso remoto.', tips: ['Encerre o contato e procure a empresa pelo canal oficial.', 'Não instale aplicativos por orientação de ligação inesperada.', 'Funcionários não precisam da sua senha ou código.'] },
  { id: 'conta', title: 'Conta invadida ou roubada', icon: 'lock-closed', color: '#B23A57', background: '#FDECF1', summary: 'Recupere o acesso com segurança.', intro: 'Uma senha descoberta ou um código compartilhado pode permitir que outra pessoa entre na sua conta.', tips: ['Use a recuperação apenas pelo aplicativo ou site oficial.', 'Troque a senha por uma nova e diferente.', 'Encerre sessões desconhecidas e ative a verificação em duas etapas.'] },
];

export const quizQuestions = [
  { id: 'q1', sender: 'Número desconhecido', message: 'Oi, mãe! Troquei de número. Faz um Pix de R$ 850 para mim?', correctAnswer: 'scam', explanation: 'Número novo, urgência e pedido de dinheiro são sinais de golpe. Ligue para o número antigo.' },
  { id: 'q2', sender: 'Aplicativo oficial do banco', message: 'A tela oficial mostra o nome do recebedor e pede que você confira os dados.', correctAnswer: 'safe', explanation: 'Conferir os dados dentro do aplicativo oficial faz parte de um pagamento seguro.' },
  { id: 'q3', sender: 'Suposto suporte', message: 'Envie o código de 6 dígitos que chegou por SMS para manter sua conta ativa.', correctAnswer: 'scam', explanation: 'Códigos de confirmação são secretos e nunca devem ser enviados a outras pessoas.' },
  { id: 'q4', sender: 'Cobrança inesperada', message: 'O boleto tem logotipo conhecido, mas o pagamento mostra uma empresa desconhecida.', correctAnswer: 'scam', explanation: 'Dados diferentes exigem que você interrompa o pagamento e confirme pelo canal oficial.' },
  { id: 'q5', sender: 'Portal oficial', message: 'Você acessou diretamente o portal oficial e conferiu beneficiário e valor.', correctAnswer: 'safe', explanation: 'O exemplo descreve verificações adequadas em canais oficiais.' },
];

export const simulations = [
  { id: 'conversa', title: 'Conversa suspeita', icon: 'chatbubble-ellipses', description: 'Observe sinais em um pedido urgente de dinheiro.', items: [
    { label: 'Número novo pedindo dinheiro', explanation: 'A foto e o nome podem ser copiados. Confirme pelo contato antigo.' },
    { label: 'Pressa para pagar em cinco minutos', explanation: 'A urgência tenta impedir que você verifique a história.' },
    { label: 'Conta de uma pessoa desconhecida', explanation: 'Pare antes de confirmar e confira o recebedor.' },
  ] },
  { id: 'loja', title: 'Loja fictícia', icon: 'storefront', description: 'Explore uma oferta e confira os sinais antes de comprar.', items: [
    { label: 'Celular por R$ 99', explanation: 'Preço muito abaixo do esperado pede pesquisa fora da loja.' },
    { label: 'Pagamento somente por Pix', explanation: 'Confira se o recebedor corresponde à empresa.' },
    { label: 'Oferta termina agora', explanation: 'Pressão para decidir rápido é um sinal de alerta.' },
  ] },
  { id: 'boleto', title: 'Boleto de exemplo', icon: 'receipt', description: 'Compare a cobrança com os dados do pagamento.', items: [
    { label: 'Beneficiário diferente', explanation: 'O nome precisa corresponder à empresa esperada.' },
    { label: 'Valor maior que a cobrança', explanation: 'Uma diferença exige conferência antes do pagamento.' },
    { label: 'Mensagem com urgência', explanation: 'Busque a segunda via no canal oficial.' },
  ] },
];

export const glossary = [
  { term: 'Autenticação em duas etapas', definition: 'Uma segunda confirmação além da senha para proteger a conta.' },
  { term: 'Beneficiário', definition: 'Pessoa ou empresa que receberá o pagamento.' },
  { term: 'Código de confirmação', definition: 'Código temporário e secreto usado para confirmar acesso.' },
  { term: 'Phishing', definition: 'Tentativa de enganar alguém para obter senhas, códigos ou dados.' },
  { term: 'Acesso remoto', definition: 'Tecnologia que permite controlar outro aparelho à distância.' },
];

export const helpItems = [
  { id: 'banco', title: 'Fale com o banco', description: 'Use apenas os canais oficiais.', steps: ['Contate o banco o quanto antes.', 'Explique a situação e siga as orientações de bloqueio.', 'Guarde protocolos e comprovantes.'] },
  { id: 'contas', title: 'Proteja suas contas', description: 'Interrompa acessos desconhecidos.', steps: ['Troque as senhas em um aparelho seguro.', 'Encerre sessões desconhecidas.', 'Ative a autenticação em duas etapas.'] },
  { id: 'registro', title: 'Registre as informações', description: 'Preserve evidências sem reenviar dados sensíveis.', steps: ['Guarde capturas, números e comprovantes.', 'Registre ocorrência nos canais indicados para sua região.', 'Avise contatos se alguém usou seu nome.'] },
];
