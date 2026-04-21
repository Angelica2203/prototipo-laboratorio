import { useRouteError, isRouteErrorResponse, useNavigate } from "react-router";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function ErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  let errorMessage = "Ha ocurrido un error inesperado.";
  let errorTitle = "Error";

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      errorTitle = "Página no encontrada";
      errorMessage = "La ruta que está buscando no existe en el sistema.";
    } else {
      errorTitle = `Error ${error.status}`;
      errorMessage = error.statusText || errorMessage;
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-gray-900">LabSystem</h1>
              <p className="text-xs text-gray-500">Gestión de Laboratorio</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Sistema de Gestión de Laboratorio Clínico
              </h2>
            </div>
          </div>
        </header>

        {/* Error Content */}
        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <CardTitle>{errorTitle}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      {errorMessage}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Esta sección del sistema no está disponible en esta demostración.
                  </p>
                  <div className="pt-4">
                    <Button
                      onClick={() => navigate("/")}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Home className="w-4 h-4 mr-2" />
                      Volver al Inicio
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
