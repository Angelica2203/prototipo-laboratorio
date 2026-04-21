import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { FileText, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function LabEnterResult() {
  const navigate = useNavigate();
  const { examId } = useParams();
  const [exam, setExam] = useState<any>(null);
  const [order, setOrder] = useState<any>(null);
  const [result, setResult] = useState("");
  const [resultSaved, setResultSaved] = useState(false);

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

  const handleSaveResult = () => {
    const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const updatedOrders = orders.map((ord: any) => {
      if (ord.id === order.id) {
        return {
          ...ord,
          exams: ord.exams.map((e: any) => {
            if (e.id === examId) {
              return {
                ...e,
                status: "Completado",
                result: result,
                completedAt: new Date().toISOString(),
                completedBy: localStorage.getItem("username") || "Laboratorista",
              };
            }
            return e;
          }),
        };
      }
      return ord;
    });

    localStorage.setItem("generatedOrders", JSON.stringify(updatedOrders));
    setResultSaved(true);
  };

  const handleContinue = () => {
    navigate(`/lab/result-confirmation/${examId}`);
  };

  if (!exam || !order) return null;

  if (resultSaved) {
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
                  Resultado Guardado
                </CardTitle>
                <CardDescription className="text-green-700">
                  El estado del examen cambió a "Completado"
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Examen</p>
                <p className="font-semibold text-lg">{exam.name}</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Resultado</p>
                <p className="font-semibold">{result}</p>
              </div>

              <Button
                onClick={handleContinue}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Continuar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Ingresar Resultado</CardTitle>
              <CardDescription>
                Paciente: {order.patient.firstName} {order.patient.lastName || order.patient.name}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Examen</p>
                  <p className="font-semibold">{exam.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tipo</p>
                  <p className="font-semibold">{exam.type}</p>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="result">Resultado del Examen</Label>
              <Textarea
                id="result"
                placeholder="Ingrese el resultado del examen"
                value={result}
                onChange={(e) => setResult(e.target.value)}
                rows={6}
                className="mt-2"
              />
            </div>

            <div className="flex justify-end pt-6 border-t">
              <Button
                onClick={handleSaveResult}
                className="bg-green-600 hover:bg-green-700 gap-2 h-11 px-6"
              >
                <CheckCircle2 className="w-4 h-4" />
                Guardar Resultado
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
