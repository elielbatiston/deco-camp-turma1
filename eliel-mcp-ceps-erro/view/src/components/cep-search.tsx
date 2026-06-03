import { useState } from "react";
import { Button } from "./ui/button";
import { useSearchCep, type CepSearchResult } from "../hooks/useSearchCep";
import { Search, MapPin, Building2, Navigation } from "lucide-react";

export function CepSearch() {
  const [cep, setCep] = useState("");
  const [lastResult, setLastResult] = useState<CepSearchResult | null>(null);
  
  const searchCep = useSearchCep();

  const handleSearch = async () => {
    if (cep.length !== 8) {
      alert("CEP deve conter exatamente 8 dígitos");
      return;
    }

    try {
      const result = await searchCep.mutateAsync({ cep });
      setLastResult(result);
    } catch (error) {
      console.error("Erro na pesquisa:", error);
    }
  };

  const handleCepChange = (value: string) => {
    // Remove caracteres não numéricos
    const numericOnly = value.replace(/\D/g, "");
    // Limita a 8 dígitos
    const limited = numericOnly.slice(0, 8);
    setCep(limited);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Pesquisa de CEP
        </h1>
        <p className="text-gray-600">
          Digite um CEP para obter informações de endereço
        </p>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={cep}
          onChange={(e) => handleCepChange(e.target.value)}
          placeholder="Digite o CEP (8 dígitos)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          maxLength={8}
        />
        <Button
          onClick={handleSearch}
          disabled={searchCep.isPending || cep.length !== 8}
          className="px-6"
        >
          {searchCep.isPending ? (
            "Pesquisando..."
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Pesquisar
            </>
          )}
        </Button>
      </div>

      {searchCep.isError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">
            Erro ao pesquisar CEP: {searchCep.error?.message}
          </p>
        </div>
      )}

      {lastResult && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          {lastResult.success ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <MapPin className="w-5 h-5 text-blue-600" />
                CEP: {lastResult.cep}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Estado:</span>
                    <span className="font-medium">{lastResult.state}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Cidade:</span>
                    <span className="font-medium">{lastResult.city}</span>
                  </div>
                  
                  {lastResult.neighborhood && (
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Bairro:</span>
                      <span className="font-medium">{lastResult.neighborhood}</span>
                    </div>
                  )}
                  
                  {lastResult.street && (
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Rua:</span>
                      <span className="font-medium">{lastResult.street}</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Serviço:</span>
                    <span className="font-medium">{lastResult.service}</span>
                  </div>
                  
                  {lastResult.location && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Coordenadas:</span>
                      </div>
                      <div className="ml-6 text-sm">
                        <div>Latitude: {lastResult.location.coordinates.latitude}</div>
                        <div>Longitude: {lastResult.location.coordinates.longitude}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-red-600">
              <p className="font-medium">CEP não encontrado</p>
              {lastResult.error && (
                <p className="text-sm text-gray-600 mt-1">{lastResult.error}</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
