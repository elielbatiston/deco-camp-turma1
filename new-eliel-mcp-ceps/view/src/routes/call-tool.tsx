import { createRoute, type RootRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { client } from "../lib/rpc.ts";
import { ArrowLeft, CheckCircle, Play, Settings, Terminal, MapPin, AlertCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button.tsx";

function CallToolDemo() {
  const [cep, setCep] = useState("");
  const [cepError, setCepError] = useState("");

  const { mutateAsync, isPending, data } = useMutation({
    mutationFn: (cep: string) => client.CEP_SEARCH({ cep }),
  });

  const handleCepSubmit = async () => {
    // Validação do CEP
    if (!cep || cep.length !== 8 || !/^\d{8}$/.test(cep)) {
      setCepError("CEP deve conter exatamente 8 dígitos numéricos");
      return;
    }

    setCepError("");
    await mutateAsync(cep);
  };

  const formatCep = (value: string) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, "");
    // Limita a 8 dígitos
    return numbers.slice(0, 8);
  };

  const handleCepChange = (value: string) => {
    const formatted = formatCep(value);
    setCep(formatted);
    if (cepError) setCepError("");
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 relative overflow-hidden min-h-screen">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30 dark:from-blue-950/20 dark:via-transparent dark:to-purple-950/20">
      </div>

      <div className="container mx-auto px-4 py-8 relative">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para Home</span>
          </Link>
        </div>

        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-xl mb-6">
            <MapPin className="w-8 h-8 text-blue-600 dark:text-blue-300" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Consulta de CEP
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Pesquise endereços usando a Brasil API. Digite um CEP com 8 dígitos para obter informações completas do endereço.
          </p>
        </header>

        {/* Demo Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 rounded-lg flex items-center justify-center mr-3">
                <Terminal className="w-5 h-5 text-green-600 dark:text-green-300" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                  CEP_SEARCH
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Ferramenta de consulta de CEP via Brasil API
                </p>
              </div>
            </div>

            {/* CEP Input */}
            <div className="mb-6">
              <label htmlFor="cep" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                CEP (8 dígitos)
              </label>
              <div className="flex gap-2">
                <input
                  id="cep"
                  type="text"
                  value={cep}
                  onChange={(e) => handleCepChange(e.target.value)}
                  placeholder="12345678"
                  className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                  maxLength={8}
                />
                <Button
                  onClick={handleCepSubmit}
                  disabled={isPending || cep.length !== 8}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </Button>
              </div>
              {cepError && (
                <p className="text-red-600 dark:text-red-400 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {cepError}
                </p>
              )}
            </div>

            {/* Response */}
            {data && (
              <div className={`border rounded-lg p-4 ${
                data.success 
                  ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' 
                  : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
              }`}>
                <div className="flex items-start gap-3">
                  {data.success ? (
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h3 className={`font-semibold mb-2 ${
                      data.success 
                        ? 'text-green-800 dark:text-green-200' 
                        : 'text-red-800 dark:text-red-200'
                    }`}>
                      {data.success ? 'Endereço Encontrado' : 'Erro na Consulta'}
                    </h3>
                    
                    {data.success ? (
                      <div className="space-y-2 text-sm">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="font-medium text-slate-700 dark:text-slate-300">CEP:</span>
                            <p className="text-slate-900 dark:text-white font-mono">{data.cep}</p>
                          </div>
                          <div>
                            <span className="font-medium text-slate-700 dark:text-slate-300">Estado:</span>
                            <p className="text-slate-900 dark:text-white">{data.state}</p>
                          </div>
                        </div>
                        <div>
                          <span className="font-medium text-slate-700 dark:text-slate-300">Cidade:</span>
                          <p className="text-slate-900 dark:text-white">{data.city}</p>
                        </div>
                        {data.neighborhood && (
                          <div>
                            <span className="font-medium text-slate-700 dark:text-slate-300">Bairro:</span>
                            <p className="text-slate-900 dark:text-white">{data.neighborhood}</p>
                          </div>
                        )}
                        {data.street && (
                          <div>
                            <span className="font-medium text-slate-700 dark:text-slate-300">Rua:</span>
                            <p className="text-slate-900 dark:text-white">{data.street}</p>
                          </div>
                        )}
                        {data.location && (
                          <div>
                            <span className="font-medium text-slate-700 dark:text-slate-300">Coordenadas:</span>
                            <p className="text-slate-900 dark:text-white font-mono">
                              {data.location.coordinates.latitude}, {data.location.coordinates.longitude}
                            </p>
                          </div>
                        )}
                        <div>
                          <span className="font-medium text-slate-700 dark:text-slate-300">Serviço:</span>
                          <p className="text-slate-900 dark:text-white">{data.service}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-red-700 dark:text-red-300">
                        {data.error || 'Erro desconhecido'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {isPending && (
              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600">
                  </div>
                  <p className="text-blue-700 dark:text-blue-300">
                    Consultando CEP...
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Brasil API
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Utilizamos a Brasil API para consultar CEPs de forma gratuita e confiável. 
                A API retorna informações completas incluindo coordenadas geográficas quando disponíveis.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Dados Completos
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Cada consulta retorna estado, cidade, bairro, rua, serviço utilizado e 
                coordenadas geográficas para localização precisa do endereço.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default (parentRoute: RootRoute) =>
  createRoute({
    path: "/demo/call-tool",
    component: CallToolDemo,
    getParentRoute: () => parentRoute,
  });
