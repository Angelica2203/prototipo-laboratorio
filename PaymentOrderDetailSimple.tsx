import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { DollarSign, ArrowRight, CreditCard, Banknote } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";

interface ExamWithPrice {
  id: string;
  name: string;
  type: string;
  price: number;
}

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

export function PaymentOrderDetailSimple() {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState("efectivo");
  const [examsWithPrices, setExamsWithPrices] = useState<ExamWithPrice[]>([]);

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const foundOrder = orders.find((o: any) => o.code === orderId || o.id === orderId);
    
    if (foundOrder) {
      setOrder(foundOrder);
      
      const examsData = foundOrder.exams.map((exam: any) => ({
        id: exam.id,
        name: exam.name,
        type: exam.type,
        price: examPrices[exam.name] || 100,
      }));
      
      setExamsWithPrices(examsData);
    }
  }, [orderId]);

  const total = examsWithPrices.reduce((sum, exam) => sum + exam.price, 0);

  const handleConfirmPayment = () => {
    const paymentId = `PAY-${Date.now()}`;
    const paymentData = {
      id: paymentId,
      orderId: order.code,
      patient: order.patient,
      exams: examsWithPrices,
      total,
      paymentMethod,
      date: new Date().toISOString(),
    };
    
    localStorage.setItem(`payment-${paymentId}`, JSON.stringify(paymentData));
    navigate(`/cashier/payment-confirmation/${paymentId}`);
  };

  if (!order) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Detalle de Orden</CardTitle>
              <CardDescription>Orden: {order.code}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-3">Información del Paciente</h3>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-500">Nombre:</span>{" "}
                  <span className="font-medium">
                    {order.patient.firstName} {order.patient.lastName || order.patient.name}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Documento:</span>{" "}
                  <span className="font-medium">
                    {order.patient.documentNumber || order.patient.identification}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Exámenes y Precios</h3>
              <div className="space-y-2">
                {examsWithPrices.map((exam) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between p-3 bg-white border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{exam.name}</p>
                      <p className="text-sm text-gray-500">{exam.type}</p>
                    </div>
                    <p className="font-semibold text-purple-600">L. {exam.price}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">Total a Pagar</span>
                  <span className="text-3xl font-bold text-purple-600">L. {total}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Método de Pago</h3>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="efectivo" id="efectivo" />
                  <Label htmlFor="efectivo" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Banknote className="w-5 h-5 text-green-600" />
                    <span>Efectivo</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="tarjeta" id="tarjeta" />
                  <Label htmlFor="tarjeta" className="flex items-center gap-2 cursor-pointer flex-1">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    <span>Tarjeta de Crédito/Débito</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex justify-end pt-6 border-t">
              <Button
                onClick={handleConfirmPayment}
                className="bg-purple-600 hover:bg-purple-700 gap-2 h-11 px-6"
              >
                Confirmar Pago
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
