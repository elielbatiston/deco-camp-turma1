# Tool de Pesquisa de CEP

Esta tool permite pesquisar CEPs brasileiros e obter informações detalhadas de endereço usando a [Brasil API](https://brasilapi.com.br/docs#tag/CEP).

## Funcionalidades

- **Pesquisa por CEP**: Digite um CEP de 8 dígitos para obter informações completas
- **Validação de entrada**: Aceita apenas números e valida o formato do CEP
- **Informações retornadas**:
  - Estado (UF)
  - Cidade
  - Bairro (quando disponível)
  - Rua (quando disponível)
  - Serviço postal
  - Coordenadas geográficas (latitude/longitude)
- **Tratamento de erros**: Mensagens claras para CEPs não encontrados ou erros de API

## Como usar

### Via Frontend (Interface Web)

1. Acesse a rota `/cep` na aplicação
2. Digite um CEP de 8 dígitos no campo de entrada
3. Clique em "Pesquisar"
4. Visualize os resultados formatados

### Via MCP (Model Context Protocol)

```typescript
// Exemplo de chamada da tool
const result = await client.SEARCH_CEP({
  cep: "01310100"
});

// Resultado esperado:
{
  cep: "01310-100",
  state: "SP",
  city: "São Paulo",
  neighborhood: "Bela Vista",
  street: "Avenida Paulista",
  service: "correios",
  location: {
    type: "Point",
    coordinates: {
      longitude: -46.6556,
      latitude: -23.5631
    }
  },
  success: true,
  error: null
}
```

## Estrutura da Tool

### Input Schema
```typescript
{
  cep: string // Deve conter exatamente 8 dígitos numéricos
}
```

### Output Schema
```typescript
{
  cep: string,           // CEP formatado
  state: string,         // Estado (UF)
  city: string,          // Cidade
  neighborhood: string | null,  // Bairro (opcional)
  street: string | null,       // Rua (opcional)
  service: string,       // Serviço postal
  location: {            // Coordenadas geográficas (opcional)
    type: string,
    coordinates: {
      longitude: number,
      latitude: number
    }
  } | null,
  success: boolean,      // Indica se a pesquisa foi bem-sucedida
  error: string | null   // Mensagem de erro (se houver)
}
```

## Validações

- **Formato do CEP**: Deve conter exatamente 8 dígitos numéricos
- **Regex de validação**: `/^\d{8}$/`
- **Tratamento de entrada**: Remove automaticamente caracteres não numéricos
- **Limite de caracteres**: Máximo de 8 dígitos

## Tratamento de Erros

### CEP não encontrado (404)
```typescript
{
  success: false,
  error: "CEP não encontrado"
}
```

### Erro de API
```typescript
{
  success: false,
  error: "Erro na API: [descrição do erro]"
}
```

### Erro de rede/conexão
```typescript
{
  success: false,
  error: "Erro desconhecido"
}
```

## Integração com Brasil API

A tool faz requisições HTTP para o endpoint:
```
GET https://brasilapi.com.br/api/cep/v1/{cep}
```

### Formatação do CEP
- **Entrada**: CEP sem formatação (ex: "01310100")
- **Envio para API**: CEP com hífen (ex: "01310-100")
- **Retorno**: CEP formatado pela API

## Componentes Frontend

### Hook React Query
```typescript
// view/src/hooks/useSearchCep.ts
export const useSearchCep = () => {
  return useMutation({
    mutationFn: (input: CepSearchInput) => client.SEARCH_CEP(input),
    onError: (error) => {
      console.error("Erro ao pesquisar CEP:", error);
    },
  });
};
```

### Componente de Interface
```typescript
// view/src/components/cep-search.tsx
export function CepSearch() {
  // Interface completa com validação e exibição de resultados
}
```

## Rotas Disponíveis

- **`/`**: Página inicial com link para pesquisa de CEP
- **`/cep`**: Página dedicada à pesquisa de CEP

## Dependências

- **Backend**: `fetch` API para requisições HTTP
- **Frontend**: TanStack Query para gerenciamento de estado
- **UI**: Tailwind CSS + shadcn/ui para estilização
- **Ícones**: Lucide React para ícones

## Exemplos de Uso

### CEP de São Paulo (Avenida Paulista)
```
Input: "01310100"
Output: {
  cep: "01310-100",
  state: "SP",
  city: "São Paulo",
  neighborhood: "Bela Vista",
  street: "Avenida Paulista",
  service: "correios",
  location: { type: "Point", coordinates: { longitude: -46.6556, latitude: -23.5631 } },
  success: true,
  error: null
}
```

### CEP de Rio de Janeiro (Copacabana)
```
Input: "22070001"
Output: {
  cep: "22070-001",
  state: "RJ",
  city: "Rio de Janeiro",
  neighborhood: "Copacabana",
  street: "Avenida Atlântica",
  service: "correios",
  location: { type: "Point", coordinates: { longitude: -43.1964, latitude: -22.9707 } },
  success: true,
  error: null
}
```

## Limitações e Considerações

1. **Rate Limiting**: A Brasil API pode ter limitações de requisições
2. **Disponibilidade**: Depende da disponibilidade da Brasil API
3. **Dados**: Alguns CEPs podem não ter informações completas (bairro, rua)
4. **Coordenadas**: Nem todos os CEPs possuem coordenadas geográficas

## Melhorias Futuras

- [ ] Cache de resultados para CEPs já pesquisados
- [ ] Histórico de pesquisas
- [ ] Busca por endereço (reverse lookup)
- [ ] Integração com mapas para visualização geográfica
- [ ] Exportação de resultados em diferentes formatos
- [ ] Validação de CEPs por região/estado
