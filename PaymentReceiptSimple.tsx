import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { FileText, Printer, Download, Home } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function PaymentReceiptSimple() {
  const navigate = useNavigate();
  const { paymentId } = useParams();
  const [payment, setPayment] = useState<any>(null);

  useEffect(() => {
    const paymentData = localStorage.getItem(`payment-${paymentId}`);
    if (paymentData) {
      setPayment(JSON.parse(paymentData));
    }
  }, [paymentId]);

  const handlePrint = () => {
    window.print();
  };

  if (!payment) return null;

  const currentDate = new Date().toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader className="border-b">
          <div className="text-center space-y-2">
            <CardTitle className="text-3xl">Recibo de Pago</CardTitle>
            <p className="text-gray-500">Sistema de Laboratorio Clínico</p>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-500 mb-1">ID de Pago</p>
                <p className="font-mono font-semibold">{payment.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Orden</p>
                <p className="font-mono font-semibold">{payment.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Fecha y Hora</p>
                <p className="font-semibold">{currentDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Método de Pago</p>
                <p className="font-semibold capitalize">{payment.paymentMethod}</p>
              </div>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-4">Información del Paciente</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Nombre</p>
                  <p className="font-semibold">
                    {payment.patient.firstName} {payment.patient.lastName || payment.patient.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Documento</p>
                  <p className="font-semibold">
                    {payment.patient.documentNumber || payment.patient.identification}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-4">Detalle de Exámenes</h3>
              <div className="space-y-3">
                {payment.exams.map((exam: any) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                  >
                    <div>
                      <p className="font-medium">{exam.name}</p>
                      <p className="text-sm text-gray-500">{exam.type}</p>
                    </div>
                    <p className="font-semibold">L. {exam.price}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-semibold">Total Pagado</span>
                  <span className="text-3xl font-bold text-purple-600">
                    L. {payment.total}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-3 pt-6 border-t">
              <Button onClick={handlePrint} variant="outline" className="gap-2">
                <Printer className="w-4 h-4" />
                Imprimir
              </Button>
              <Button onClick={handlePrint} variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Descargar PDF
              </Button>
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-purple-600 hover:bg-purple-700 gap-2"
              >
                <Home className="w-4 h-4" />
                Dashboard
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
