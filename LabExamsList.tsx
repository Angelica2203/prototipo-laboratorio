import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Beaker, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function LabExamsList() {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [examsInProcess, setExamsInProcess] = useState<any[]>([]);

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const foundOrder = orders.find((o: any) => o.code === orderId || o.id === orderId);
    
    if (foundOrder) {
      setOrder(foundOrder);
      const inProcessExams = foundOrder.exams.filter(
        (exam: any) => exam.status === "En proceso"
      );
      setExamsInProcess(inProcessExams);
    }
  }, [orderId]);

  const handleSelectExam = (examId: string) => {
    navigate(`/lab/enter-result/${examId}`);
  };

  if (!order) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Beaker className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Exámenes de la Orden</CardTitle>
              <CardDescription>Orden: {order.code}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-gray-50 rounded-lg mb-4">
            <h3 className="font-semibold mb-2">Paciente</h3>
            <p className="text-gray-700">
              {order.patient.firstName} {order.patient.lastName || order.patient.name}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Exámenes en Proceso</h3>
        </CardHeader>
        <CardContent>
          {examsInProcess.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No hay exámenes en proceso para esta orden
            </p>
          ) : (
            <div className="space-y-3">
              {examsInProcess.map((exam) => (
                <div
                  key={exam.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:border-green-400 transition-colors"
                >
                  <div>
                    <p className="font-semibold">{exam.name}</p>
                    <p className="text-sm text-gray-500">{exam.type}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-blue-500">En Proceso</Badge>
                    <Button
                      onClick={() => handleSelectExam(exam.id)}
                      className="bg-green-600 hover:bg-green-700"
                      size="sm"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Ingresar Resultado
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
