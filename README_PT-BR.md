# Sistema de Gestão de Visitantes da Igreja

Um sistema completo em Angular 19 para gerenciar visitantes de igrejas, totalmente responsivo para dispositivos móveis.

## 📋 Funcionalidades

### 🔐 Autenticação
- Login de usuários
- Registro de novos usuários (Administrador e não-Administrador)
- Gerenciamento de sessão com LocalStorage

### 👥 Cadastro de Visitantes (Usuários Não-Admin)
- **Convidado por?** - Nome de quem convidou o visitante
- **Participa de célula?** - Campo de sim/não com exibição condicional
  - Se sim: **Nome do Líder?** - Campo obrigatório
- **Nome do visitante** - Campo obrigatório
- **Número do telefone** - Campo obrigatório
- **Endereço** - Campo obrigatório
- **Data de Nascimento** - Campo opcional
- **Mora junto ou é Casado?** - Dropdown com opções
- **Pedido de Oração** - TextArea para observações

### 📊 Dashboard Administrativo
- **Estatísticas**:
  - Total de visitantes
  - Total que participa de célula
  - Total com pedido de oração
  - Data do último cadastro
  
- **Tabela de Visitantes**:
  - Visualizar todos os visitantes cadastrados
  - Buscar por nome, telefone ou endereço
  - Ordenar por data, nome ou telefone
  - Deletar visitantes
  
- **Exportar Dados em Múltiplos Formatos**:
  - 📄 PDF
  - 📋 CSV (Excel)
  - 📝 TXT
  - 🖼️ Imagem PNG

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js (v18+)
- npm (v9+)
- Angular CLI (v19)

### Passos para Executar

1. **Navegar para a pasta do projeto**:
   ```bash
   cd controle-visitante-consolidacao
   ```

2. **Instalar dependências** (se não estiverem instaladas):
   ```bash
   npm install
   ```

3. **Iniciar o servidor de desenvolvimento**:
   ```bash
   ng serve
   ```

4. **Abrir no navegador**:
   - O navegador abrirá automaticamente em: `http://localhost:4200`
   - Se não abrir, acesse manualmente: `http://localhost:4200`

## 📱 Responsividade

O sistema foi otimizado para:
- ✅ Smartphones (320px - 480px)
- ✅ Tablets (481px - 768px)
- ✅ Desktops (769px+)

Todos os formulários e tabelas se adaptam perfeitamente em qualquer dispositivo!

## 🔑 Credenciais de Teste

### Admin
- **Email**: admin@teste.com
- **Senha**: admin123
- **Tipo**: Administrador

### Usuário Regular
- **Email**: usuario@teste.com
- **Senha**: user123
- **Tipo**: Não-Administrador

**Nota**: Na primeira execução, esses usuários não existem. Você deve registrar novos usuários através da tela de login.

## 🏗️ Estrutura do Projeto

```
src/app/
├── components/
│   ├── login/                    # Componente de autenticação
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.css
│   ├── visitor-form/             # Formulário para cadastro de visitantes
│   │   ├── visitor-form.component.ts
│   │   ├── visitor-form.component.html
│   │   └── visitor-form.component.css
│   └── admin-dashboard/          # Dashboard para administradores
│       ├── admin-dashboard.component.ts
│       ├── admin-dashboard.component.html
│       └── admin-dashboard.component.css
├── services/
│   ├── auth.service.ts          # Autenticação e gerenciamento de usuários
│   ├── visitor.service.ts       # CRUD de visitantes
│   └── export.service.ts        # Exportação de dados
├── guards/
│   └── auth.guard.ts            # Proteção de rotas
├── models/
│   ├── user.model.ts            # Interface de usuário
│   └── visitor.model.ts         # Interface de visitante
├── app.routes.ts                # Configuração de rotas
├── app.ts                       # Componente raiz
└── app.html                     # Template da aplicação
```

## 💾 Persistência de Dados

Todos os dados são armazenados em **LocalStorage** do navegador:
- `users`: Array de usuários registrados
- `currentUser`: Usuário logado
- `visitors`: Array de visitantes cadastrados

**Importante**: Os dados são locais e específicos do navegador. Não há sincronização com servidor!

## 🔒 Segurança

- ⚠️ **AVISO**: Este é um sistema de demonstração/desenvolvimento
- Senhas são armazenadas em LocalStorage (não é seguro para produção)
- Use HTTPS e implemente autenticação real em produção
- Considere usar um backend Node.js/Express para produção

## 🎨 Personalização

Os temas de cores podem ser personalizados editando os arquivos CSS:
- `login.component.css` - Paleta roxa
- `visitor-form.component.css` - Paleta roxa
- `admin-dashboard.component.css` - Paleta azul

## 🐛 Troubleshooting

### Erro: "ng serve not found"
- Instale a CLI do Angular globalmente: `npm install -g @angular/cli@latest`

### Dados não aparecem após refresh
- Os dados estão no LocalStorage, verifique se os cookies estão habilitados

### Problema na compilação
- Limpe o cache: `ng serve --poll`
- Delete `node_modules` e reinstale: `rm -rf node_modules && npm install`

## 📖 Como Usar

### Para Usuários Não-Administradores
1. Registre-se como usuário regular
2. Faça login
3. Preencha o formulário com os dados do visitante
4. Clique em "Salvar"

### Para Administradores
1. Registre-se marcando "Registrar como Administrador"
2. Faça login
3. Acesse o dashboard para ver todos os visitantes
4. Use os filtros e ordenação
5. Exporte os dados em formato desejado

## 📦 Build para Produção

```bash
ng build --configuration production
```

Os arquivos compilados estarão em `dist/controle-visitante-consolidacao/`

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação do Angular em: https://angular.dev

## 📄 Licença

Este projeto é fornecido como demonstração educacional.

---

**Desenvolvido com ❤️ usando Angular 19**
