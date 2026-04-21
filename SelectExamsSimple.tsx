import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Beaker, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";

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

export function SelectExamsSimple() {
  const navigate = useNavigate();
  const [selectedExams, setSelectedExams] = useState<string[]>([]);
  const [patientData, setPatientData] = useState<any>(null);

  useEffect(() => {
    const savedPatient = localStorage.getItem("currentPatient");
    if (savedPatient) {
      setPatientData(JSON.parse(savedPatient));
    }
  }, []);

  const handleExamToggle = (examId: string) => {
    setSelectedExams((prev) =>
      prev.includes(examId)
        ? prev.filter((id) => id !== examId)
        : [...prev, examId]
    );
  };

  const handleContinue = () => {
    localStorage.setItem("selectedExams", JSON.stringify(selectedExams));
    navigate("/reception/generate-order");
  };

  const selectedExamsData = availableExams.filter((exam) =>
    selectedExams.includes(exam.id)
  );

  if (!patientData) return null;

  return (
    <div className="max-w-5xl mx-auto">
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Beaker className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Selección de Exámenes</CardTitle>
              <CardDescription>
                Paciente: {patientData.firstName} {patientData.lastName}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Lista de exámenes */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Exámenes Disponibles</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {availableExams.map((exam) => (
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
                        <h4 className="font-semibold text-gray-900">{exam.name}</h4>
                        <p className="text-sm text-gray-600">{exam.type}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumen */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <h3 className="text-lg font-semibold">Exámenes Seleccionados</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  {selectedExamsData.length === 0 ? (
                    <p className="text-sm text-gray-400">
                      No ha seleccionado ningún examen
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedExamsData.map((exam) => (
                        <div
                          key={exam.id}
                          className="flex items-center gap-2 text-sm"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span>{exam.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <Button
                    onClick={handleContinue}
                    disabled={selectedExamsData.length === 0}
                    className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
                  >
                    Continuar
                    <ArrowRight className="w-4 h-4" />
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
