import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { FileText, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface ExamOption {
  id: string;
  name: string;
  type: string;
}

const availableExams: ExamOption[] = [
  { id: "EX001", name: "Hemograma Completo", type: "Hematología" },
  { id: "EX002", name: "Glucosa en Sangre", type: "Química Clínica" },
  { id: "EX003", name: "Colesterol Total", type: "Química Clínica" },
  { id: "EX004", name: "Triglicéridos", type: "Química Clínica" },
  { id: "EX005", name: "Creatinina", type: "Química Clínica" },
  { id: "EX006", name: "Examen General de Orina", type: "Urología" },
  { id: "EX007", name: "Perfil Hepático", type: "Química Clínica" },
  { id: "EX008", name: "Perfil Renal", type: "Química Clínica" },
  { id: "EX009", name: "Perfil Tiroideo", type: "Endocrinología" },
  { id: "EX010", name: "Ácido Úrico", type: "Química Clínica" },
];

export function GenerateOrderSimple() {
  const navigate = useNavigate();
  const [patientData, setPatientData] = useState<any>(null);
  const [selectedExamsIds, setSelectedExamsIds] = useState<string[]>([]);
  const [orderGenerated, setOrderGenerated] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const username = localStorage.getItem("username");

  useEffect(() => {
    const savedPatient = localStorage.getItem("currentPatient");
    const savedExams = localStorage.getItem("selectedExams");

    if (savedPatient && savedExams) {
      setPatientData(JSON.parse(savedPatient));
      setSelectedExamsIds(JSON.parse(savedExams));
    }
  }, []);

  const selectedExams = availableExams.filter((exam) =>
    selectedExamsIds.includes(exam.id)
  );

  const handleGenerateOrder = () => {
    const orderNum = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, "0");
    const newOrderCode = `ORD-2026-${orderNum}`;
    setOrderCode(newOrderCode);

    const examsWithStatus = selectedExams.map((exam) => ({
      ...exam,
      status: "En proceso",
      id: `${newOrderCode}-${exam.id}`,
    }));

    const existingOrders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const newOrder = {
      id: newOrderCode,
      code: newOrderCode,
      patient: patientData,
      exams: examsWithStatus,
      createdAt: new Date().toISOString(),
      createdBy: username,
      status: "En proceso",
    };
    existingOrders.push(newOrder);
    localStorage.setItem("generatedOrders", JSON.stringify(existingOrders));

    setOrderGenerated(true);
  };

  const handleNewOrder = () => {
    localStorage.removeItem("currentPatient");
    localStorage.removeItem("selectedExams");
    navigate("/reception/register-patient");
  };

  if (!patientData) return null;

  if (orderGenerated) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="border-green-500 border-2">
          <CardHeader className="bg-green-50">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-green-900">
                  Orden Generada Exitosamente
                </CardTitle>
                <CardDescription className="text-green-700">
                  La orden ha sido generada correctamente
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="text-center p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                <p className="text-sm text-gray-600 mb-2">Código de Orden</p>
                <p className="text-4xl font-bold text-blue-600 tracking-wider">
                  {orderCode}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Paciente</p>
                  <p className="font-semibold">
                    {patientData.firstName} {patientData.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Documento</p>
                  <p className="font-semibold">{patientData.documentNumber}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Exámenes con Estado "En Proceso"</h3>
                <div className="space-y-2">
                  {selectedExams.map((exam) => (
                    <div
                      key={exam.id}
                      className="flex items-center justify-between p-3 bg-white border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{exam.name}</p>
                        <p className="text-sm text-gray-500">{exam.type}</p>
                      </div>
                      <Badge className="bg-blue-500">En Proceso</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleNewOrder}
                  className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Nueva Orden
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Confirmar Orden</CardTitle>
              <CardDescription>
                Revise la información antes de confirmar
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-500">Paciente</p>
                <p className="font-semibold">
                  {patientData.firstName} {patientData.lastName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Documento</p>
                <p className="font-semibold">{patientData.documentNumber}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Exámenes Seleccionados</h3>
              <div className="space-y-2">
                {selectedExams.map((exam) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between p-4 bg-white border rounded-lg"
                  >
                    <div>
                      <p className="font-semibold">{exam.name}</p>
                      <p className="text-sm text-gray-500">{exam.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t">
              <Button
                onClick={handleGenerateOrder}
                className="bg-green-600 hover:bg-green-700 gap-2 h-11 px-6"
              >
                <CheckCircle2 className="w-4 h-4" />
                Confirmar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
