import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, User, CreditCard, DollarSign, Receipt } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { getAllOrders } from "../data/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { RegisterPaymentDialog } from "./RegisterPaymentDialog";

// Precios de los exámenes (coincide con SelectExams)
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

export function PaymentOrderDetail() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  const allOrders = getAllOrders();
  const order = allOrders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No se encontró la orden solicitada</p>
            <Button
              onClick={() => navigate("/cashier/search-order")}
              className="mt-4"
              variant="outline"
            >
              Volver a Búsqueda
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Calcular el total basado en los precios de los exámenes
  const examsWithPrices = order.exams.map((exam) => ({
    ...exam,
    price: examPrices[exam.name] || 100, // Precio por defecto si no se encuentra
  }));

  const totalAmount = examsWithPrices.reduce((sum, exam) => sum + exam.price, 0);

  return (
    <>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/cashier/search-order")}
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>

        {/* Order Header Card */}
        <Card>
          <CardHeader className="bg-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Detalle de Orden y Total</CardTitle>
                <CardDescription className="text-base mt-1">
                  Código de orden: <span className="font-semibold">{order.code}</span>
                </CardDescription>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Fecha de registro</p>
                <p className="font-medium text-gray-900">{order.createdAt}</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Patient Information */}
        <Card>
          <CardHeader>
            <CardTitle>Datos del Paciente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Nombre Completo</p>
                  <p className="font-semibold text-gray-900">{order.patient.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Documento de Identidad</p>
                  <p className="font-semibold text-gray-900">
                    {order.patient.identification}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exams Table */}
        <Card>
          <CardHeader>
            <CardTitle>Exámenes Solicitados</CardTitle>
            <CardDescription>Detalle de los exámenes incluidos en esta orden</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Nombre del Examen</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Precio Unitario</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {examsWithPrices.map((exam, index) => (
                  <TableRow key={exam.id}>
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell className="font-medium">{exam.name}</TableCell>
                    <TableCell className="text-gray-600">{exam.type}</TableCell>
                    <TableCell className="text-right font-semibold text-blue-600">
                      L. {exam.price.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-blue-50 font-semibold">
                  <TableCell colSpan={3} className="text-right text-lg">
                    Total a Pagar:
                  </TableCell>
                  <TableCell className="text-right text-2xl text-blue-600">
                    L. {totalAmount.toFixed(2)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => navigate("/cashier/search-order")}
            size="lg"
          >
            Volver
          </Button>
          <Button
            onClick={() => setShowPaymentDialog(true)}
            className="bg-green-600 hover:bg-green-700 gap-2"
            size="lg"
          >
            <DollarSign className="w-5 h-5" />
            Registrar Pago
          </Button>
        </div>
      </div>

      {/* Payment Dialog */}
      <RegisterPaymentDialog
        open={showPaymentDialog}
        onOpenChange={setShowPaymentDialog}
        order={order}
        totalAmount={totalAmount}
      />
    </>
  );
}
