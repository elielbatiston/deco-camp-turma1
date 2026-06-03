# Consulta de CEP com Deco MCP

Sistema completo para consulta de CEPs usando a [Brasil API](https://brasilapi.com.br/docs#tag/CEP), implementado com Deco MCP (Model Context Protocol) e React + Tailwind CSS.

## 🚀 Funcionalidades

### 📍 Consulta de CEP
- **Tool Direta**: `CEP_SEARCH` - Consulta CEPs via Brasil API
- **Interface Web**: Interface React responsiva para consultas

### 🔍 Dados Retornados
- CEP formatado
- Estado (UF)
- Cidade
- Bairro (quando disponível)
- Rua (quando disponível)
- Serviço utilizado
- Coordenadas geográficas (latitude/longitude)

## 🏗️ Arquitetura

### Backend (MCP Server)
- **Cloudflare Workers** com Deco runtime
- **Tool**: `CEP_SEARCH` - Consulta direta à Brasil API
- **Validação**: CEP deve conter exatamente 8 dígitos numéricos

### Frontend (React App)
- **Vite + React + TypeScript**
- **Tailwind CSS** para estilização
- **TanStack Router** para roteamento
- **TanStack Query** para gerenciamento de estado
- **shadcn/ui** para componentes

## 🛠️ Tecnologias

- **Backend**: Deco MCP, Cloudflare Workers, TypeScript
- **Frontend**: React 18, Vite, Tailwind CSS, TypeScript
- **API**: Brasil API (gratuita e confiável)
- **Deploy**: Cloudflare Workers

## 📁 Estrutura do Projeto

```
new-eliel-mcp-ceps/
├── server/                 # MCP Server (Cloudflare Workers + Deco)
│   ├── main.ts            # Server com tool de consulta de CEP
│   ├── deco.gen.ts        # Tipos gerados para integrações
│   └── wrangler.toml      # Configuração Cloudflare Workers
├── view/                   # React Frontend
│   ├── src/
│   │   ├── routes/        # Rotas da aplicação
│   │   │   ├── call-tool.tsx    # Interface para tool de CEP
│   │   │   ├── workflows.tsx    # Demonstração de workflows
│   │   │   └── views.tsx        # Dashboard interativo
│   │   ├── components/    # Componentes UI
│   │   └── lib/           # Utilitários e RPC client
│   └── package.json       # Dependências frontend
└── package.json           # Workspace root
```

## 🚀 Como Usar

### 1. Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Configurar Deco (primeira vez)
npm run configure

# Iniciar desenvolvimento
npm run dev
```

### 2. Geração de Tipos

```bash
# Gerar tipos para integrações externas
npm run gen

# Gerar tipos para suas próprias tools
npm run gen:self
```

### 3. Deploy

```bash
# Deploy para produção
npm run deploy
```

## 📱 Interfaces Disponíveis

### 1. **Tool de CEP** (`/demo/call-tool`)
- Consulta direta de CEPs
- Validação em tempo real
- Exibição completa dos dados do endereço
- Tratamento de erros

### 2. **Workflows** (`/demo/workflows`)
- Demonstração de workflows genéricos
- Exemplo de como criar workflows personalizados

### 3. **Dashboard** (`/demo/views`)
- Interface interativa
- Estatísticas de consultas
- Demonstração de componentes React

## 🔧 API Endpoints

### Tool: CEP_SEARCH
```typescript
// Input
{
  cep: string // 8 dígitos numéricos
}

// Output
{
  cep: string,
  state: string,
  city: string,
  neighborhood?: string,
  street?: string,
  service: string,
  location?: {
    type: string,
    coordinates: {
      longitude: string,
      latitude: string
    }
  },
  success: boolean,
  error?: string
}
```

## 🌐 Brasil API

Este projeto utiliza a [Brasil API](https://brasilapi.com.br/docs#tag/CEP), uma API gratuita e confiável para consulta de CEPs brasileiros.

**Características:**
- ✅ Gratuita
- ✅ Sem limite de requisições
- ✅ Dados atualizados
- ✅ Coordenadas geográficas
- ✅ Alta disponibilidade

## 🎯 Casos de Uso

### Para Desenvolvedores
- **MCP Server**: Use como servidor MCP para agentes de IA
- **API de CEP**: Integre em suas aplicações
- **Tool Simples**: Consulta direta e eficiente de endereços

### Para Usuários Finais
- **Consulta Rápida**: Pesquise CEPs de forma simples
- **Dados Completos**: Obtenha informações completas do endereço
- **Interface Moderna**: Use uma interface web responsiva

## 🔒 Validações

- **CEP**: Deve conter exatamente 8 dígitos numéricos
- **Formato**: Aceita apenas números (formatação automática)
- **API**: Tratamento de erros para CEPs não encontrados

## 🚨 Tratamento de Erros

- **CEP Inválido**: Validação de formato
- **CEP Não Encontrado**: Retorna erro específico
- **Erro de API**: Tratamento de falhas de rede
- **Interface**: Feedback visual para todos os cenários

## 📊 Monitoramento

- **Logs**: Console do servidor durante desenvolvimento
- **Status**: Indicadores visuais de sucesso/erro
- **Performance**: Métricas de tempo de resposta

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🔗 Links Úteis

- [Brasil API](https://brasilapi.com.br/docs#tag/CEP) - Documentação da API de CEPs
- [Deco.chat](https://deco.chat) - Plataforma de desenvolvimento MCP
- [Cloudflare Workers](https://workers.cloudflare.com/) - Plataforma de edge computing
- [React](https://react.dev/) - Biblioteca JavaScript para interfaces
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitário

---

**Desenvolvido com ❤️ usando Deco MCP e Brasil API**
