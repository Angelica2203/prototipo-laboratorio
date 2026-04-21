import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, CreditCard, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { getAllOrders } from "../data/mockData";

export function SearchOrderForPayment() {
  const navigate = useNavigate();
  const [orderCode, setOrderCode] = useState("");
  const [error, setError] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!orderCode.trim()) {
      setError("Debe ingresar el código de la orden");
      return;
    }

    // Buscar la orden
    const allOrders = getAllOrders();
    const order = allOrders.find(
      (o) => o.code.toLowerCase() === orderCode.toLowerCase()
    );

    if (order) {
      // Verificar si ya está pagada
      const payments = JSON.parse(localStorage.getItem("payments") || "[]");
      const isPaid = payments.some((p: any) => p.orderId === order.id);

      if (isPaid) {
        setError("Esta orden ya ha sido pagada. No se puede procesar un pago duplicado");
        return;
      }

      navigate(`/cashier/order-detail/${order.id}`);
    } else {
      setError("No se encontró ninguna orden con el código ingresado. Verifique e intente nuevamente");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Gestionar Cobro</CardTitle>
              <CardDescription>
                Ingrese el código de la orden para procesar el pago
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Order Code Input */}
            <div className="space-y-2">
              <Label htmlFor="orderCode">Código Único de la Orden</Label>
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

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard")}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 h-12"
              >
                <Search className="w-4 h-4 mr-2" />
                Buscar
              </Button>
            </div>
          </form>

          {/* Recent Orders Quick Access */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Órdenes Recientes Pendientes de Pago
            </h3>
            <div className="space-y-2">
              {(() => {
                const allOrders = getAllOrders();
                const payments = JSON.parse(localStorage.getItem("payments") || "[]");
                const unpaidOrders = allOrders
                  .filter((order) => !payments.some((p: any) => p.orderId === order.id))
                  .slice(0, 5);

                if (unpaidOrders.length === 0) {
                  return (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No hay órdenes pendientes de pago
                    </p>
                  );
                }

                return unpaidOrders.map((order) => (
                  <button
                    key={order.id}
                    onClick={() => navigate(`/cashier/order-detail/${order.id}`)}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{order.code}</p>
                        <p className="text-sm text-gray-500">{order.patient.name}</p>
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.exams.length} examen(es)
                      </div>
                    </div>
                  </button>
                ));
              })()}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
