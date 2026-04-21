import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { CheckCircle2, FileText, Printer } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function PaymentConfirmation() {
  const navigate = useNavigate();
  const { paymentId } = useParams();
  const [payment, setPayment] = useState<any>(null);

  useEffect(() => {
    const paymentData = localStorage.getItem(`payment-${paymentId}`);
    if (paymentData) {
      setPayment(JSON.parse(paymentData));
    }
  }, [paymentId]);

  const handleViewReceipt = () => {
    navigate(`/cashier/receipt/${paymentId}`);
  };

  if (!payment) return null;

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="border-green-500 border-2">
        <CardHeader className="bg-green-50">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl text-green-900">
                Pago Registrado Exitosamente
              </CardTitle>
              <CardDescription className="text-green-700">
                El pago ha sido procesado correctamente
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            <div className="text-center p-6 bg-purple-50 rounded-lg border-2 border-purple-200">
              <p className="text-sm text-gray-600 mb-2">ID de Pago</p>
              <p className="text-2xl font-bold text-purple-600">
                {payment.id}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-500">Paciente</p>
                <p className="font-semibold">
                  {payment.patient.firstName} {payment.patient.lastName || payment.patient.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Orden</p>
                <p className="font-semibold">{payment.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Método de Pago</p>
                <p className="font-semibold capitalize">{payment.paymentMethod}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Pagado</p>
                <p className="font-semibold text-purple-600">L. {payment.total}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 pt-4">
              <Button
                onClick={handleViewReceipt}
                className="bg-purple-600 hover:bg-purple-700 gap-2"
              >
                <FileText className="w-4 h-4" />
                Ver Recibo
              </Button>
              <Button
                onClick={() => navigate("/cashier/search-order")}
                variant="outline"
                className="gap-2"
              >
                Nuevo Cobro
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
