import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, TestTube, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { getAllOrders } from "../data/mockData";

export function SearchOrder() {
  const navigate = useNavigate();
  const [orderCode, setOrderCode] = useState("");
  const [error, setError] = useState("");

  // Obtener todas las órdenes (mock + generadas)
  const allOrders = getAllOrders();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!orderCode.trim()) {
      setError("Debe ingresar el código de la orden");
      return;
    }

    // Buscar la orden por código
    const order = allOrders.find(
      (o) => o.code.toLowerCase() === orderCode.toLowerCase().trim()
    );

    if (order) {
      // Verificar si tiene exámenes en proceso o completados
      const hasRelevantExams = order.exams.some(
        (e) => e.status === "En proceso" || e.status === "Completado"
      );

      if (hasRelevantExams) {
        navigate(`/lab/order/${order.id}`);
      } else {
        setError(
          "Esta orden no tiene exámenes disponibles para gestionar"
        );
      }
    } else {
      setError("No se encontró ninguna orden con el código ingresado");
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TestTube className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle>Registrar Resultados de Laboratorio</CardTitle>
              <CardDescription>
                Ingrese el código de la orden para procesar los resultados
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Search Input */}
            <div className="space-y-2">
              <Label htmlFor="orderCode">
                Código Único de la Orden
              </Label>
              <div className="relative">
                <Input
                  id="orderCode"
                  type="text"
                  placeholder="Ej: ORD-2026-001"
                  value={orderCode}
                  onChange={(e) => {
                    setOrderCode(e.target.value);
                    setError("");
                  }}
                  className={`h-12 text-lg ${error ? "border-red-500" : ""}`}
                  autoFocus
                />
              </div>
              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Search Button */}
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-12">
              <Search className="w-4 h-4 mr-2" />
              Buscar Orden
            </Button>
          </form>

          {/* Quick Access */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Órdenes Recientes
            </h3>
            <div className="space-y-2">
              {(() => {
                const ordersWithRelevantExams = allOrders
                  .filter((order) =>
                    order.exams.some(
                      (e) => e.status === "En proceso" || e.status === "Completado"
                    )
                  )
                  .slice(0, 5);

                if (ordersWithRelevantExams.length === 0) {
                  return (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No hay órdenes disponibles
                    </p>
                  );
                }

                return ordersWithRelevantExams.map((order) => {
                  const inProcessCount = order.exams.filter(
                    (e) => e.status === "En proceso"
                  ).length;
                  const completedCount = order.exams.filter(
                    (e) => e.status === "Completado"
                  ).length;

                  return (
                    <button
                      key={order.id}
                      onClick={() => navigate(`/lab/order/${order.id}`)}
                      className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{order.code}</p>
                          <p className="text-sm text-gray-500">
                            {order.patient.name}
                          </p>
                        </div>
                        <div className="text-sm flex gap-3">
                          {inProcessCount > 0 && (
                            <span className="text-blue-600 font-medium">
                              {inProcessCount} en proceso
                            </span>
                          )}
                          {completedCount > 0 && (
                            <span className="text-green-600 font-medium">
                              {completedCount} completado{completedCount > 1 ? "s" : ""}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                });
              })()}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}