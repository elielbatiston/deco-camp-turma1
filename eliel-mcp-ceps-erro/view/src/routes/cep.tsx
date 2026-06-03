import { createRoute, type RootRoute } from "@tanstack/react-router";
import { CepSearch } from "@/components/cep-search";
import { DecoButton } from "@/components/deco-button";

function CepPage() {
  return (
    <div className="bg-slate-900 min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Deco"
            className="w-8 h-8 object-contain"
          />
          <div>
            <h1 className="text-xl font-semibold text-white">
              Pesquisa de CEP
            </h1>
            <p className="text-sm text-slate-400">
              Consulte endereços usando a Brasil API
            </p>
          </div>
        </div>

        <DecoButton />
      </div>

      {/* Main Content */}
      <CepSearch />

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-slate-700">
        <p className="text-xs text-slate-500 text-center">
          Dados fornecidos pela <a 
            href="https://brasilapi.com.br" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Brasil API
          </a>
        </p>
      </div>
    </div>
  );
}

export default (parentRoute: RootRoute) =>
  createRoute({
    path: "/cep",
    component: CepPage,
    getParentRoute: () => parentRoute,
  });
