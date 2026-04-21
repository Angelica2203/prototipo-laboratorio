import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Receipt, Eye, Search, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function PaymentHistory() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMethod, setFilterMethod] = useState("all");

  useEffect(() => {
    const savedPayments = localStorage.getItem("payments");
    if (savedPayments) {
      const parsedPayments = JSON.parse(savedPayments);
      // Ordenar por fecha descendente (más recientes primero)
      parsedPayments.sort((a: any, b: any) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setPayments(parsedPayments);
    }
  }, []);

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.orderCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.patientIdentification.includes(searchTerm) ||
      payment.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMethod =
      filterMethod === "all" || payment.paymentMethod === filterMethod;

    return matchesSearch && matchesMethod;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("es-HN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getPaymentMethodBadge = (method: string) => {
    const colors: any = {
      Efectivo: "bg-green-100 text-green-700 hover:bg-green-100",
      Tarjeta: "bg-blue-100 text-blue-700 hover:bg-blue-100",
      Transferencia: "bg-purple-100 text-purple-700 hover:bg-purple-100",
    };

    return (
      <Badge className={colors[method] || "bg-gray-100 text-gray-700"}>
        {method}
      </Badge>
    );
  };

  const totalRevenue = payments.reduce((sum, p) => sum + p.totalAmount, 0);

  return (
    <div className="max-w-6xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Receipt className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl">Historial de Pagos</CardTitle>
              <CardDescription>
                Registro de todas las transacciones realizadas
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filtros */}
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por código, paciente o ID de pago..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterMethod} onValueChange={setFilterMethod}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los métodos</SelectItem>
                <SelectItem value="Efectivo">Efectivo</SelectItem>
                <SelectItem value="Tarjeta">Tarjeta</SelectItem>
                <SelectItem value="Transferencia">Transferencia</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Lista de pagos */}
          {filteredPayments.length === 0 ? (
            <div className="text-center py-12">
              <Receipt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {payments.length === 0
                  ? "No hay pagos registrados"
                  : "No se encontraron pagos con los filtros seleccionados"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg text-blue-600">
                          {payment.orderCode}
                        </h3>
                        {getPaymentMethodBadge(payment.paymentMethod)}
                      </div>
                      <div className="grid md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">ID de Pago</p>
                          <p className="font-semibold text-gray-900">{payment.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Paciente</p>
                          <p className="font-semibold">{payment.patientName}</p>
                          <p className="text-gray-600">{payment.patientIdentification}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Monto Total</p>
                          <p className="font-bold text-green-600 text-lg">
                            L. {payment.totalAmount.toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Fecha y Hora</p>
                          <p className="font-semibold">{formatDate(payment.date)}</p>
                          <p className="text-gray-600 text-xs">Por: {payment.cashier}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/cashier/receipt/${payment.id}`)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Estadísticas */}
          {payments.length > 0 && (
            <div className="grid md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{payments.length}</p>
                <p className="text-sm text-gray-600">Total de Pagos</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">
                  L. {totalRevenue.toFixed(2)}
                </p>
                <p className="text-sm text-gray-600">Ingresos Totales</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">
                  {payments.filter((p) => p.paymentMethod === "Efectivo").length}
                </p>
                <p className="text-sm text-gray-600">Pagos en Efectivo</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-600">
                  {payments.filter((p) => p.paymentMethod === "Tarjeta").length}
                </p>
                <p className="text-sm text-gray-600">Pagos con Tarjeta</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
