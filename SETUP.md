# 🚀 GUIA RÁPIDO DE SETUP - Sistema de Gestão de Visitantes

## ⚡ Início Rápido (30 segundos)

```bash
# 1. Navegar para a pasta do projeto
cd controle-visitante-consolidacao

# 2. Instalar dependências (apenas na primeira vez)
npm install

# 3. Iniciar servidor
ng serve

# 4. Abrir navegador em: http://localhost:4200
```

## 📚 Guia Completo

### 1. Primeira Execução

Ao abrir a aplicação **pela primeira vez**, dados de teste são carregados automaticamente:

#### ✅ Usuários Pré-criados:
- **Admin**: admin@teste.com / admin123
- **Usuário Regular**: usuario@teste.com / user123

#### ✅ Visitantes de Exemplo:
- Pedro Oliveira (Participa de célula com Maria Santos)
- Carlos Mendes (Não participa de célula)

### 2. Tela de Login

#### Opções:
1. **Entrar** - Use credenciais acima ou crie novas
2. **Criar Nova Conta** - Registre um novo usuário
   - Marque "Registrar como Administrador" para acesso total
   - Deixe desmarcado para acesso limitado (apenas formulário)

### 3. Fluxo para Usuário Regular

```
Login → Formulário de Visitante → Preencher Dados → Salvar
```

**Campos do Formulário**:
1. **Convidado por** (obrigatório) - Nome de quem convidou
2. **Participa de célula?** - Sim/Não
   - Se Sim → Digite o **Nome do Líder**
3. **Nome do visitante** (obrigatório)
4. **Número do telefone** (obrigatório)
5. **Endereço** (obrigatório)
6. **Data de Nascimento** (opcional)
7. **Mora junto ou é Casado?** - Selecione uma opção
8. **Pedido de Oração** (opcional) - Observações

**Dicas**:
- ✅ Preencha sempre os campos obrigatórios
- ✅ Se marcar "Participa de célula", o nome do líder é obrigatório
- ✅ Clique "Salvar" para registrar o visitante
- ✅ Clique "Limpar" para resetar o formulário
- ✅ Dados são salvos automaticamente no navegador

### 4. Fluxo para Administrador

```
Login → Dashboard → Visualizar/Filtrar/Exportar Visitantes
```

**Dashboard Possui**:

#### 📊 Estatísticas (Topo)
- Total de visitantes
- Quantos participam de célula
- Quantos têm pedido de oração
- Data do último cadastro

#### 🔍 Controles de Busca
- **Barra de Busca**: Filtrar por nome, telefone ou endereço
- **Ordenação**: Por data, nome ou telefone

#### 📤 Exportar Dados
Clique em um dos botões:
- **PDF** - Baixar relatório em PDF
- **CSV** - Abrir em Excel/Sheets
- **TXT** - Arquivo de texto simples
- **Imagem** - Captura visual da tabela

#### 👥 Tabela de Visitantes
- Visualizar todos os cadastros
- Ver se participa de célula (✓/✗)
- Ver pedido de oração (🙏)
- Clicar no telefone para ligar
- Deletar visitante com 🗑️

### 5. Responsividade Mobile

#### 📱 Em Smartphones:
- Menu se adapta automaticamente
- Tabela em formato comprimido
- Botões grandes e fáceis de tocar
- Teclado otimizado para entrada de dados

**Teste no seu celular**:
1. No PC Windows: `ipconfig` → procure IPv4
2. No celular: Acesse `http://[seu-ip]:4200`
3. Exemplo: `http://192.168.1.100:4200`

### 6. Dados e Armazenamento

#### 💾 Onde os dados são salvos?
- **LocalStorage** do navegador (dados locais)
- Cada navegador/dispositivo tem seus próprios dados
- Dados persistem após fechar a aba/navegador

#### ⚠️ Importante:
- **Não sincroniza** entre dispositivos
- **Limpar cache** do navegador apaga os dados
- Para usar em múltiplos locais, sincronize manualmente via exportação/importação

### 7. Dicas de Uso

#### 🎯 Para Igrejas:
1. Configure um tablet/PC no templo
2. Use pelo menos 2 usuários (admin + recepção)
3. Admin exporta dados semanalmente para backup

#### 🔐 Segurança:
- Cada usuário tem suas credenciais
- Admin pode visualizar todos os visitantes
- Usuários regulares só podem registrar novos

#### 📊 Relatorios:
- Exporte periodicamente (semana, mês)
- Use CSV para análises em Excel
- Use Imagem para compartilhar em grupos

### 8. Troubleshooting

#### ❌ "Porta 4200 já está em uso"
```bash
# Use outra porta
ng serve --port 4201
```

#### ❌ "Comando ng não encontrado"
```bash
# Instale a CLI globalmente
npm install -g @angular/cli@latest
```

#### ❌ "Dados desapareceram"
- Verifique se foi limpo o cache/cookies
- Verifique se está no mesmo navegador
- Exporte seus dados regularmente como backup

#### ❌ "Formulário não envia"
- ✅ Verifique se todos os campos obrigatórios estão preenchidos
- ✅ Se selecionou "célula", coloque o nome do líder
- ✅ Nome completo, telefone e endereço são obrigatórios

### 9. Build para Produção

Se quiser hospedar online:

```bash
# Compilar otimizado
ng build --configuration production

# Arquivos em: dist/controle-visitante-consolidacao/
# Hospede esses arquivos em um servidor web
```

### 10. Contatos e Suporte

- 📖 Documentação Angular: https://angular.dev
- 🐛 Problemas técnicos: Verificar console (F12 → Console)
- 💾 Fazer backup: Exportar dados regularmente

---

## 🎓 Versão de Teste - Recursos Inclusos

✅ Autenticação com 2 níveis (Admin/Usuário)
✅ Formulário dinâmico com validação
✅ Busca e filtros avançados
✅ Exportar em 4 formatos diferentes
✅ Design 100% responsivo
✅ 100% em português
✅ Dados persistem no navegador
✅ Usuarios de teste pré-carregados

---

**Desenvolvido com ❤️ para Igreja Consolidação**

*Última atualização: Abril 2026*
