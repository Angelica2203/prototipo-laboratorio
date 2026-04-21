import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { CheckCircle2, Home, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function LabResultConfirmation() {
  const navigate = useNavigate();
  const { examId } = useParams();
  const [exam, setExam] = useState<any>(null);
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    
    for (const ord of orders) {
      const foundExam = ord.exams.find((e: any) => e.id === examId);
      if (foundExam) {
        setExam(foundExam);
        setOrder(ord);
        break;
      }
    }
  }, [examId]);

  if (!exam || !order) return null;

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
                Confirmación de Resultado
              </CardTitle>
              <CardDescription className="text-green-700">
                El resultado ha sido registrado exitosamente
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-3">Información del Examen</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Examen</p>
                  <p className="font-semibold">{exam.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Estado</p>
                  <Badge className="bg-green-600">Completado</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Paciente</p>
                  <p className="font-semibold">
                    {order.patient.firstName} {order.patient.lastName || order.patient.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Orden</p>
                  <p className="font-semibold">{order.code}</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Nota:</span> El estado del examen se actualizó
                automáticamente a "Completado" sin necesidad de recargar la página.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-3 pt-4">
              <Button
                onClick={() => navigate("/lab/search-order")}
                className="bg-green-600 hover:bg-green-700 gap-2"
              >
                <FileText className="w-4 h-4" />
                Nuevo Registro
              </Button>
              <Button
                onClick={() => navigate("/dashboard")}
                variant="outline"
                className="gap-2"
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
