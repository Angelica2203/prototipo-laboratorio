import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { CheckCircle2, Printer, Home, Receipt } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function PaymentSuccess() {
  const { paymentId } = useParams();
  const navigate = useNavigate();
  const [payment, setPayment] = useState<any>(null);

  useEffect(() => {
    // Cargar el pago desde localStorage
    const payments = JSON.parse(localStorage.getItem("payments") || "[]");
    const foundPayment = payments.find((p: any) => p.id === paymentId);
    setPayment(foundPayment);
  }, [paymentId]);

  if (!payment) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">Pago no encontrado</p>
            <Button
              onClick={() => navigate("/cashier/search-order")}
              className="mt-4"
              variant="outline"
            >
              Volver
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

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
      Efectivo: "bg-green-100 text-green-700",
      Tarjeta: "bg-blue-100 text-blue-700",
      Transferencia: "bg-purple-100 text-purple-700",
    };

    return (
      <Badge className={`${colors[method] || "bg-gray-100 text-gray-700"} hover:${colors[method]}`}>
        {method}
      </Badge>
    );
  };

  const handleGenerateReceipt = () => {
    navigate(`/cashier/receipt/${payment.id}`);
  };

  const handleFinish = () => {
    navigate("/cashier/search-order");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="border-green-500 border-2">
        <CardHeader className="bg-green-50">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl text-green-900">
                Pago Registrado Correctamente
              </CardTitle>
              <p className="text-green-700 mt-1">
                La transacción se ha completado exitosamente
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {/* Payment ID */}
            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">ID de Transacción</p>
              <p className="text-2xl font-bold text-blue-600">{payment.id}</p>
            </div>

            {/* Payment Details */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Código de Orden</p>
                <p className="font-bold text-lg text-gray-900">{payment.orderCode}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Paciente</p>
                <p className="font-semibold text-gray-900">{payment.patientName}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Total Pagado</p>
                <p className="font-bold text-2xl text-green-600">
                  L. {payment.totalAmount.toFixed(2)}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Método de Pago</p>
                <div className="mt-1">{getPaymentMethodBadge(payment.paymentMethod)}</div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Monto recibido:</span>
                <span className="font-semibold">L. {payment.amountReceived.toFixed(2)}</span>
              </div>
              {payment.change > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Cambio devuelto:</span>
                  <span className="font-semibold text-green-600">
                    L. {payment.change.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t pt-3">
                <span className="text-gray-600">Fecha y Hora:</span>
                <span className="font-semibold">{formatDate(payment.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Procesado por:</span>
                <span className="font-semibold">{payment.cashier}</span>
              </div>
            </div>

            {/* Exams Summary */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-semibold text-blue-900 mb-2">
                Exámenes Incluidos ({payment.exams.length})
              </p>
              <div className="space-y-1">
                {payment.exams.slice(0, 3).map((exam: any) => (
                  <p key={exam.id} className="text-sm text-blue-700">
                    • {exam.name}
                  </p>
                ))}
                {payment.exams.length > 3 && (
                  <p className="text-sm text-blue-600 font-medium">
                    + {payment.exams.length - 3} más
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid md:grid-cols-2 gap-3 pt-4">
              <Button
                onClick={handleGenerateReceipt}
                variant="outline"
                size="lg"
                className="gap-2"
              >
                <Receipt className="w-5 h-5" />
                Generar Comprobante
              </Button>
              <Button
                onClick={handleFinish}
                className="bg-blue-600 hover:bg-blue-700 gap-2"
                size="lg"
              >
                <Home className="w-5 h-5" />
                Finalizar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
