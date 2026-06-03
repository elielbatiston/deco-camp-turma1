import { useMutation } from "@tanstack/react-query";
import { client } from "../lib/rpc";

export interface CepSearchInput {
  cep: string;
}

export interface CepSearchResult {
  cep: string;
  state: string;
  city: string;
  neighborhood: string | null;
  street: string | null;
  service: string;
  location: {
    type: string;
    coordinates: {
      longitude: number;
      latitude: number;
    };
  } | null;
  success: boolean;
  error: string | null;
}

export const useSearchCep = () => {
  return useMutation({
    mutationFn: (input: CepSearchInput) => client.SEARCH_CEP(input),
    onError: (error) => {
      console.error("Erro ao pesquisar CEP:", error);
    },
  });
};
