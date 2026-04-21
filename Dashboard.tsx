import { useNavigate } from "react-router";
import { Activity, UserPlus, Beaker, LogOut, DollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

export function Dashboard() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">LabSystem</h1>
                <p className="text-xs text-gray-500">Sistema de Gestión de Laboratorio</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{username}</p>
                <p className="text-xs text-gray-500">
                  {userRole === "reception" ? "Recepcionista" : "Laboratorista"}
                </p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Seleccione un Módulo
          </h2>
          <p className="text-gray-600 mt-2">
            Elija la funcionalidad que desea utilizar
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Módulo de Recepción */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-400">
            <CardHeader>
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <UserPlus className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Módulo de Recepción</CardTitle>
              <CardDescription className="text-base">
                Registro de pacientes y generación de órdenes de exámenes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  Registrar nuevos pacientes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  Seleccionar exámenes de laboratorio
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  Generar órdenes de examen
                </li>
              </ul>
              <Button
                onClick={() => navigate("/reception/register-patient")}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Acceder a Recepción
              </Button>
            </CardContent>
          </Card>

          {/* Módulo de Laboratorio */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-400">
            <CardHeader>
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Beaker className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">Módulo de Laboratorio</CardTitle>
              <CardDescription className="text-base">
                Registro de resultados y gestión de exámenes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                  Buscar órdenes de examen
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                  Registrar resultados
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                  Validar exámenes
                </li>
              </ul>
              <Button
                onClick={() => navigate("/lab")}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Acceder a Laboratorio
              </Button>
            </CardContent>
          </Card>

          {/* Módulo de Caja */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-purple-400">
            <CardHeader>
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Módulo de Caja</CardTitle>
              <CardDescription className="text-base">
                Gestión de cobros y comprobantes de pago
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
                  Buscar órdenes para cobro
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
                  Registrar pagos
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
                  Generar comprobantes
                </li>
              </ul>
              <Button
                onClick={() => navigate("/cashier/search-order")}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                Acceder a Caja
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Info adicional */}
        <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">
            Información del Sistema
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p className="font-medium text-gray-700">Fecha actual:</p>
              <p>28 de Febrero, 2026</p>
            </div>
            <div>
              <p className="font-medium text-gray-700">Versión del sistema:</p>
              <p>1.0.0 (Prototipo Académico)</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}