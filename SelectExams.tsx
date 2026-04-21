import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Beaker, ArrowRight, ArrowLeft, CheckCircle2, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";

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

export function SelectExams() {
  const navigate = useNavigate();
  const [selectedExams, setSelectedExams] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [patientData, setPatientData] = useState<any>(null);

  useEffect(() => {
    // Verificar que exista información del paciente
    const savedPatient = localStorage.getItem("currentPatient");
    if (!savedPatient) {
      navigate("/reception/register-patient");
      return;
    }
    setPatientData(JSON.parse(savedPatient));
  }, [navigate]);

  const handleExamToggle = (examId: string) => {
    setSelectedExams((prev) =>
      prev.includes(examId)
        ? prev.filter((id) => id !== examId)
        : [...prev, examId]
    );
  };

  const handleContinue = () => {
    if (selectedExams.length === 0) {
      alert("Por favor seleccione al menos un examen");
      return;
    }
    // Guardar exámenes seleccionados
    localStorage.setItem("selectedExams", JSON.stringify(selectedExams));
    navigate("/reception/generate-order");
  };

  const filteredExams = availableExams.filter(
    (exam) =>
      exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedExamsData = availableExams.filter((exam) =>
    selectedExams.includes(exam.id)
  );

  const totalPrice = selectedExamsData.reduce((sum, exam) => sum + exam.price, 0);

  if (!patientData) return null;

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Beaker className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-2xl">Selección de Exámenes</CardTitle>
                <CardDescription>
                  Seleccione los exámenes que desea realizar para el paciente
                </CardDescription>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Paciente</p>
              <p className="font-semibold text-gray-900">{patientData.name}</p>
              <p className="text-sm text-gray-600">{patientData.identification}</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Lista de exámenes disponibles */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Exámenes Disponibles</h3>
                <Badge variant="secondary">{filteredExams.length} exámenes</Badge>
              </div>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar exámenes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {filteredExams.map((exam) => (
                  <div
                    key={exam.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedExams.includes(exam.id)
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-blue-300"
                    }`}
                    onClick={() => handleExamToggle(exam.id)}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={selectedExams.includes(exam.id)}
                        onCheckedChange={() => handleExamToggle(exam.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-gray-900">{exam.name}</h4>
                            <p className="text-sm text-gray-600">{exam.type}</p>
                          </div>
                          <p className="font-semibold text-blue-600">L. {exam.price}</p>
                        </div>
                        <div className="flex gap-4 mt-2 text-xs text-gray-500">
                          <span>⏱️ {exam.turnaroundTime}</span>
                          {exam.preparationRequired && (
                            <Badge variant="outline" className="text-xs">
                              Requiere ayuno
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumen de selección */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <h3 className="text-lg font-semibold">Resumen de Selección</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-2">Exámenes seleccionados</p>
                  {selectedExamsData.length === 0 ? (
                    <p className="text-sm text-gray-400">
                      No ha seleccionado ningún examen
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedExamsData.map((exam) => (
                        <div
                          key={exam.id}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                            {exam.name}
                          </span>
                          <span className="text-gray-600">L. {exam.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold text-blue-600">
                      L. {totalPrice}
                    </span>
                  </div>
                  <Badge className="w-full justify-center py-1">
                    {selectedExamsData.length} examen(es) seleccionado(s)
                  </Badge>
                </div>

                {selectedExamsData.some((e) => e.preparationRequired) && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs text-amber-800">
                      <span className="font-semibold">⚠️ Importante:</span> Algunos
                      exámenes requieren ayuno de 8-12 horas.
                    </p>
                  </div>
                )}

                <div className="space-y-2 pt-4">
                  <Button
                    onClick={handleContinue}
                    disabled={selectedExamsData.length === 0}
                    className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
                  >
                    Continuar a Generar Orden
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => navigate("/reception/register-patient")}
                    variant="outline"
                    className="w-full gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Volver
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
