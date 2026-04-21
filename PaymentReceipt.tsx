import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { Activity, Printer, Download, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export function PaymentReceipt() {
  const { paymentId } = useParams();
  const navigate = useNavigate();
  const [payment, setPayment] = useState<any>(null);
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const payments = JSON.parse(localStorage.getItem("payments") || "[]");
    const foundPayment = payments.find((p: any) => p.id === paymentId);
    setPayment(foundPayment);
  }, [paymentId]);

  if (!payment) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">Comprobante no encontrado</p>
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
      hour12: true,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Calcular precio de cada examen (igual que en PaymentOrderDetail)
  const examPrices: { [key: string]: number } = {
    "Hemograma Completo": 250,
    "Glucosa en Sangre": 150,
    "Colesterol Total": 200,
    "Triglicéridos": 200,
    "Creatinina": 180,
    "Examen General de Orina": 100,
    "Perfil Hepático": 400,
    "Perfil Renal": 350,
    "Perfil Tiroideo": 500,
    "Ácido Úrico": 150,
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Action Buttons (No imprimir) */}
      <div className="mb-6 flex gap-3 print:hidden">
        <Button
          variant="ghost"
          onClick={() => navigate("/cashier/search-order")}
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>
        <div className="flex-1"></div>
        <Button variant="outline" onClick={handlePrint} className="gap-2">
          <Printer className="w-4 h-4" />
          Imprimir
        </Button>
        <Button variant="outline" onClick={handlePrint} className="gap-2">
          <Download className="w-4 h-4" />
          Descargar
        </Button>
      </div>

      {/* Receipt Card */}
      <Card className="shadow-lg print:shadow-none">
        <CardContent className="p-8" ref={receiptRef}>
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b-2 border-blue-600">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-bold text-gray-900">LabSystem</h1>
                <p className="text-sm text-gray-600">Sistema de Gestión de Laboratorio Clínico</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <p>Tegucigalpa, Honduras</p>
              <p>Tel: +504 2222-3333 | Email: info@labsystem.hn</p>
            </div>
          </div>

          {/* Receipt Title */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              COMPROBANTE DE PAGO
            </h2>
            <p className="text-sm text-gray-500">No. {payment.id}</p>
          </div>

          {/* Payment Details */}
          <div className="mb-6 space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600 font-medium">Fecha y Hora:</span>
              <span className="text-gray-900 font-semibold">{formatDate(payment.date)}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600 font-medium">Código de Orden:</span>
              <span className="text-gray-900 font-semibold">{payment.orderCode}</span>
            </div>
          </div>

          {/* Patient Information */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Datos del Paciente</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Nombre:</span>
                <span className="text-gray-900 font-medium">{payment.patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Documento:</span>
                <span className="text-gray-900 font-medium">{payment.patientIdentification}</span>
              </div>
            </div>
          </div>

          {/* Exams List */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 pb-2 border-b">
              Lista de Exámenes
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 text-gray-600 font-medium">#</th>
                  <th className="text-left py-2 text-gray-600 font-medium">Examen</th>
                  <th className="text-right py-2 text-gray-600 font-medium">Precio</th>
                </tr>
              </thead>
              <tbody>
                {payment.exams.map((exam: any, index: number) => {
                  const price = examPrices[exam.name] || 100;
                  return (
                    <tr key={exam.id} className="border-b">
                      <td className="py-2">{index + 1}</td>
                      <td className="py-2">{exam.name}</td>
                      <td className="text-right py-2">L. {price.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Payment Summary */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
            <div className="space-y-2">
              <div className="flex justify-between text-lg">
                <span className="text-gray-700 font-medium">Subtotal:</span>
                <span className="text-gray-900 font-semibold">
                  L. {payment.totalAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-2xl font-bold border-t-2 border-blue-300 pt-2">
                <span className="text-blue-900">Total Pagado:</span>
                <span className="text-blue-600">L. {payment.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-6 grid grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-gray-600 mb-1">Método de Pago:</p>
              <p className="font-semibold text-gray-900">{payment.paymentMethod}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-gray-600 mb-1">Procesado por:</p>
              <p className="font-semibold text-gray-900">{payment.cashier}</p>
            </div>
          </div>

          {/* Change Information */}
          {payment.change > 0 && (
            <div className="mb-6 p-3 bg-green-50 rounded border border-green-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Monto recibido:</span>
                <span className="font-semibold text-gray-900">
                  L. {payment.amountReceived.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-gray-700">Cambio devuelto:</span>
                <span className="font-semibold text-green-600">
                  L. {payment.change.toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="text-center pt-6 border-t-2 border-gray-200">
            <p className="text-lg font-semibold text-blue-600 mb-3">
              ¡Gracias por su pago!
            </p>
            <p className="text-sm text-gray-600">
              Este comprobante es válido como constancia de pago.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Conserve este documento para cualquier consulta o reclamo.
            </p>
          </div>

          {/* Barcode or QR placeholder */}
          <div className="mt-6 text-center">
            <div className="inline-block p-4 bg-gray-100 rounded">
              <p className="text-xs text-gray-500 mb-2">Código de Verificación</p>
              <p className="font-mono text-sm font-semibold">{payment.id}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
