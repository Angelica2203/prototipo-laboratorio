import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { FileText, CheckCircle2, Printer, Download, Home } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface ExamOption {
  id: string;
  name: string;
  type: string;
  price: number;
  preparationRequired: boolean;
  turnaroundTime: string;
}

const availableExams: ExamOption[] = [
  {
    id: "EX001",
    name: "Hemograma Completo",
    type: "Hematología",
    price: 250,
    preparationRequired: false,
    turnaroundTime: "2 horas",
  },
  {
    id: "EX002",
    name: "Glucosa en Sangre",
    type: "Química Clínica",
    price: 150,
    preparationRequired: true,
    turnaroundTime: "1 hora",
  },
  {
    id: "EX003",
    name: "Colesterol Total",
    type: "Química Clínica",
    price: 200,
    preparationRequired: true,
    turnaroundTime: "2 horas",
  },
  {
    id: "EX004",
    name: "Triglicéridos",
    type: "Química Clínica",
    price: 200,
    preparationRequired: true,
    turnaroundTime: "2 horas",
  },
  {
    id: "EX005",
    name: "Creatinina",
    type: "Química Clínica",
    price: 180,
    preparationRequired: false,
    turnaroundTime: "2 horas",
  },
  {
    id: "EX006",
    name: "Examen General de Orina",
    type: "Urología",
    price: 100,
    preparationRequired: false,
    turnaroundTime: "1 hora",
  },
  {
    id: "EX007",
    name: "Perfil Hepático",
    type: "Química Clínica",
    price: 400,
    preparationRequired: true,
    turnaroundTime: "3 horas",
  },
  {
    id: "EX008",
    name: "Perfil Renal",
    type: "Química Clínica",
    price: 350,
    preparationRequired: false,
    turnaroundTime: "3 horas",
  },
  {
    id: "EX009",
    name: "Perfil Tiroideo",
    type: "Endocrinología",
    price: 500,
    preparationRequired: false,
    turnaroundTime: "4 horas",
  },
  {
    id: "EX010",
    name: "Ácido Úrico",
    type: "Química Clínica",
    price: 150,
    preparationRequired: false,
    turnaroundTime: "2 horas",
  },
];

export function GenerateOrder() {
  const navigate = useNavigate();
  const [patientData, setPatientData] = useState<any>(null);
  const [selectedExamsIds, setSelectedExamsIds] = useState<string[]>([]);
  const [orderGenerated, setOrderGenerated] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const username = localStorage.getItem("username");

  useEffect(() => {
    // Verificar datos del paciente y exámenes seleccionados
    const savedPatient = localStorage.getItem("currentPatient");
    const savedExams = localStorage.getItem("selectedExams");

    if (!savedPatient || !savedExams) {
      navigate("/reception/register-patient");
      return;
    }

    setPatientData(JSON.parse(savedPatient));
    setSelectedExamsIds(JSON.parse(savedExams));
  }, [navigate]);

  const selectedExams = availableExams.filter((exam) =>
    selectedExamsIds.includes(exam.id)
  );

  const totalPrice = selectedExams.reduce((sum, exam) => sum + exam.price, 0);

  const handleGenerateOrder = () => {
    // Generar código de orden único
    const timestamp = Date.now();
    const orderNum = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, "0");
    const newOrderCode = `ORD-2026-${orderNum}`;
    setOrderCode(newOrderCode);

    // Preparar exámenes con estado "En proceso" automáticamente
    const examsWithStatus = selectedExams.map((exam) => ({
      ...exam,
      status: "En proceso",
      id: `${newOrderCode}-${exam.id}`,
    }));

    // Guardar orden
    const existingOrders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const newOrder = {
      id: newOrderCode,
      code: newOrderCode,
      patient: patientData,
      exams: examsWithStatus,
      total: totalPrice,
      createdAt: new Date().toLocaleString("es-ES", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      createdBy: username,
      status: "Pendiente",
    };
    existingOrders.push(newOrder);
    localStorage.setItem("generatedOrders", JSON.stringify(existingOrders));

    setOrderGenerated(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewOrder = () => {
    // Limpiar datos temporales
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
              {/* Código de orden */}
              <div className="text-center p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                <p className="text-sm text-gray-600 mb-2">Código de Orden</p>
                <p className="text-4xl font-bold text-blue-600 tracking-wider">
                  {orderCode}
                </p>
              </div>

              {/* Información del paciente */}
              <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Paciente</p>
                  <p className="font-semibold">{patientData.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Identificación</p>
                  <p className="font-semibold">{patientData.identification}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Edad / Género</p>
                  <p className="font-semibold">
                    {patientData.age} años - {patientData.gender}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Teléfono</p>
                  <p className="font-semibold">{patientData.phone}</p>
                </div>
              </div>

              {/* Exámenes solicitados */}
              <div>
                <h3 className="font-semibold mb-3">Exámenes Solicitados</h3>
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
                      <p className="font-semibold text-blue-600">L. {exam.price}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <span className="font-semibold text-lg">Total</span>
                  <span className="text-2xl font-bold text-blue-600">
                    L. {totalPrice}
                  </span>
                </div>
              </div>

              {/* Información adicional */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <h4 className="font-semibold text-amber-900 mb-2">
                  Instrucciones para el paciente:
                </h4>
                <ul className="space-y-1 text-sm text-amber-800">
                  {selectedExams.some((e) => e.preparationRequired) && (
                    <li>• Debe presentarse en ayunas de 8-12 horas para algunos exámenes</li>
                  )}
                  <li>• Presentar este código de orden en el laboratorio</li>
                  <li>• Traer documento de identificación original</li>
                  <li>
                    • Los resultados estarán disponibles en un plazo máximo de 24 horas
                  </li>
                </ul>
              </div>

              {/* Botones de acción */}
              <div className="grid md:grid-cols-3 gap-3 pt-4">
                <Button onClick={handlePrint} variant="outline" className="gap-2">
                  <Printer className="w-4 h-4" />
                  Imprimir
                </Button>
                <Button onClick={handlePrint} variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Descargar PDF
                </Button>
                <Button
                  onClick={handleNewOrder}
                  className="bg-blue-600 hover:bg-blue-700 gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Nueva Orden
                </Button>
              </div>

              <div className="flex justify-center pt-4">
                <Button onClick={() => navigate("/dashboard")} variant="link" className="gap-2">
                  <Home className="w-4 h-4" />
                  Volver al Dashboard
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
              <CardTitle className="text-2xl">Generar Orden de Exámenes</CardTitle>
              <CardDescription>
                Revise la información y confirme para generar la orden
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Información del paciente */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Información del Paciente
              </h3>
              <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Nombre Completo</p>
                  <p className="font-semibold">{patientData.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Identificación</p>
                  <p className="font-semibold">{patientData.identification}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Edad</p>
                  <p className="font-semibold">{patientData.age} años</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Género</p>
                  <p className="font-semibold">{patientData.gender}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Teléfono</p>
                  <p className="font-semibold">{patientData.phone}</p>
                </div>
                {patientData.email && (
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold">{patientData.email}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Exámenes seleccionados */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Exámenes Seleccionados
              </h3>
              <div className="space-y-2">
                {selectedExams.map((exam) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between p-4 bg-white border rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="font-semibold">{exam.name}</p>
                          <div className="flex gap-3 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {exam.type}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              ⏱️ {exam.turnaroundTime}
                            </span>
                            {exam.preparationRequired && (
                              <Badge variant="outline" className="text-xs">
                                Requiere ayuno
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="font-semibold text-blue-600 text-lg">L. {exam.price}</p>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mt-4 p-4 bg-blue-50 rounded-lg">
                <span className="text-lg font-semibold">Total a Pagar</span>
                <span className="text-3xl font-bold text-blue-600">L. {totalPrice}</span>
              </div>
            </div>

            {/* Advertencias */}
            {selectedExams.some((e) => e.preparationRequired) && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-900">
                  <span className="font-semibold">⚠️ Advertencia:</span> Algunos
                  exámenes requieren ayuno de 8-12 horas. Asegúrese de informar al
                  paciente sobre las preparaciones necesarias.
                </p>
              </div>
            )}

            {/* Información del registro */}
            <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
              <div className="grid md:grid-cols-2 gap-2">
                <p>
                  <span className="font-medium">Registrado por:</span> {username}
                </p>
                <p>
                  <span className="font-medium">Fecha:</span> 28 de Febrero, 2026
                </p>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex justify-between pt-6 border-t">
              <Button
                onClick={() => navigate("/reception/select-exams")}
                variant="outline"
              >
                Volver a Exámenes
              </Button>
              <Button
                onClick={handleGenerateOrder}
                className="bg-green-600 hover:bg-green-700 gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Generar Orden
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
