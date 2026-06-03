// deno-lint-ignore-file require-await
import { withRuntime } from "@deco/workers-runtime";
import {
  createTool,
} from "@deco/workers-runtime/mastra";
import { z } from "zod";
import type { Env as DecoEnv } from "./deco.gen.ts";

interface Env extends DecoEnv {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

const createCepSearchTool = (_env: Env) =>
  createTool({
    id: "CEP_SEARCH",
    description: "Pesquisa um CEP e retorna os dados de endereço usando a Brasil API",
    inputSchema: z.object({ 
      cep: z.string().regex(/^\d{8}$/, "CEP deve conter exatamente 8 dígitos numéricos")
    }),
    outputSchema: z.object({ 
      cep: z.string(),
      state: z.string(),
      city: z.string(),
      neighborhood: z.string().optional(),
      street: z.string().optional(),
      service: z.string(),
      location: z.object({
        type: z.string(),
        coordinates: z.object({
          longitude: z.string(),
          latitude: z.string()
        })
      }).optional(),
      success: z.boolean(),
      error: z.string().optional()
    }),
    execute: async ({ context }) => {
      try {
        const { cep } = context;
        
        // Formata o CEP para o formato esperado pela API (XXXXX-XXX)
        const formattedCep = `${cep.slice(0, 5)}-${cep.slice(5)}`;
        
        // Faz a requisição para a Brasil API
        const response = await fetch(`https://brasilapi.com.br/api/cep/v1/${formattedCep}`);
        
        if (!response.ok) {
          if (response.status === 404) {
            return {
              cep: cep,
              state: "",
              city: "",
              neighborhood: "",
              street: "",
              service: "brasilapi",
              success: false,
              error: "CEP não encontrado"
            };
          }
          throw new Error(`Erro na API: ${response.status}`);
        }
        
        const data = await response.json();
        
        return {
          cep: data.cep,
          state: data.state,
          city: data.city,
          neighborhood: data.neighborhood || "",
          street: data.street || "",
          service: data.service,
          location: data.location ? {
            type: data.location.type,
            coordinates: {
              longitude: data.location.coordinates.longitude,
              latitude: data.location.coordinates.latitude
            }
          } : undefined,
          success: true
        };
        
      } catch (error) {
        return {
          cep: context.cep,
          state: "",
          city: "",
          neighborhood: "",
          street: "",
          service: "brasilapi",
          success: false,
          error: error instanceof Error ? error.message : "Erro desconhecido"
        };
      }
    },
  });

const fallbackToView = (viewPath: string = "/") => (req: Request, env: Env) => {
  const LOCAL_URL = "http://localhost:4000";
  const url = new URL(req.url);
  const useDevServer = (req.headers.get("origin") || req.headers.get("host"))
    ?.includes("localhost");

  const request = new Request(
    useDevServer
      ? new URL(`${url.pathname}${url.search}`, LOCAL_URL)
      : new URL(viewPath, req.url),
    req,
  );

  return useDevServer ? fetch(request) : env.ASSETS.fetch(request);
};

const { Workflow } = withRuntime<Env>({
  workflows: [],
  tools: [createCepSearchTool],
  fetch: fallbackToView("/"),
});

export { Workflow };

export default withRuntime<Env>({
  workflows: [],
  tools: [createCepSearchTool],
  fetch: fallbackToView("/"),
});
