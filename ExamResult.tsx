import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Save,
  CheckCircle2,
  AlertCircle,
  Calendar,
  User,
  TestTube,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { getAllOrders, currentLabTechnician } from "../data/mockData";

interface ValidationError {
  field: string;
  message: string;
}

export function ExamResult() {
  const { examId } = useParams();
  const navigate = useNavigate();

  // Estado local para el examen
  const [examData, setExamData] = useState<any>(null);
  const [orderData, setOrderData] = useState<any>(null);
  const [result, setResult] = useState("");
  const [observations, setObservations] = useState("");
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Cargar datos iniciales
  useEffect(() => {
    loadExamData();
  }, [examId]);

  const loadExamData = () => {
    const allOrders = getAllOrders();
    let foundExam = null;
    let foundOrder = null;

    for (const o of allOrders) {
      const e = o.exams.find((ex: any) => ex.id === examId);
      if (e) {
        foundExam = e;
        foundOrder = o;
        break;
      }
    }

    if (foundExam && foundOrder) {
      setExamData(foundExam);
      setOrderData(foundOrder);
      setResult(foundExam.result || "");
      setObservations(foundExam.observations || "");
    }
  };

  const isEditMode = examData?.status === "Completado" && examData?.result;

  if (!examData || !orderData) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No se encontró el examen solicitado</p>
            <Button
              onClick={() => navigate("/lab")}
              className="mt-4"
              variant="outline"
            >
              Volver a Órdenes
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const validateForm = (): boolean => {
    const newErrors: ValidationError[] = [];

    if (!result.trim()) {
      newErrors.push({
        field: "result",
        message: "Debe ingresar el resultado del examen",
      });
    } else if (examData.unit && isNaN(Number(result))) {
      newErrors.push({
        field: "result",
        message: "El resultado debe ser un número válido",
      });
    } else if (Number(result) < 0) {
      newErrors.push({
        field: "result",
        message: "El resultado no puede ser un valor negativo",
      });
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleResultChange = (value: string) => {
    setResult(value);
    // Validación en tiempo real
    if (value.trim()) {
      setErrors((prev) => prev.filter((e) => e.field !== "result"));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Actualizar el examen en localStorage
    const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const orderIndex = orders.findIndex(
      (o: any) => o.id === orderData.id || o.code === orderData.code
    );

    if (orderIndex !== -1) {
      const examIndex = orders[orderIndex].exams.findIndex(
        (e: any) => e.id === examId
      );

      if (examIndex !== -1) {
        const now = new Date().toLocaleString("es-ES", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        });

        const updatedExam = {
          ...orders[orderIndex].exams[examIndex],
          result: result,
          observations: observations,
          status: "Completado",
          completedBy: isEditMode
            ? orders[orderIndex].exams[examIndex].completedBy
            : currentLabTechnician.name,
          completedAt: isEditMode
            ? orders[orderIndex].exams[examIndex].completedAt
            : now,
          lastEditedBy: isEditMode ? currentLabTechnician.name : undefined,
          lastEditedAt: isEditMode ? now : undefined,
        };

        orders[orderIndex].exams[examIndex] = updatedExam;
        localStorage.setItem("generatedOrders", JSON.stringify(orders));

        // Actualizar el estado local inmediatamente
        setTimeout(() => {
          setIsSubmitting(false);
          setShowSuccess(true);
          setExamData(updatedExam); // Actualizar el estado local con el examen actualizado

          // Ocultar mensaje de éxito después de 3 segundos
          setTimeout(() => {
            setShowSuccess(false);
          }, 3000);
        }, 500);
      }
    }
  };

  const getFieldError = (field: string) => {
    return errors.find((e) => e.field === field);
  };

  const isResultOutOfRange = () => {
    if (!examData.referenceRange || !result) return false;
    const numResult = Number(result);
    if (isNaN(numResult)) return false;

    // Parsear rango (ej: "70-100" o "<200")
    if (examData.referenceRange.includes("-")) {
      const [min, max] = examData.referenceRange.split("-").map(Number);
      return numResult < min || numResult > max;
    } else if (examData.referenceRange.startsWith("<")) {
      const max = Number(examData.referenceRange.substring(1));
      return numResult >= max;
    } else if (examData.referenceRange.startsWith(">")) {
      const min = Number(examData.referenceRange.substring(1));
      return numResult <= min;
    }
    return false;
  };


  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate(`/lab/order/${orderData.id}`)}
        className="text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a la orden
      </Button>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 animate-in fade-in duration-500">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-green-900">
                ¡Resultado Guardado Exitosamente!
              </p>
              <p className="text-sm text-green-700">
                {isEditMode
                  ? "Los cambios han sido guardados correctamente"
                  : "El resultado ha sido registrado y el estado actualizado a Completado"}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <CardTitle>
                  {isEditMode ? "Editar Resultado del Examen" : "Registrar Resultado del Examen"}
                </CardTitle>
                {isEditMode && (
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    Completado
                  </Badge>
                )}
              </div>
              <CardDescription>
                {isEditMode
                  ? "Modifique los campos necesarios para actualizar el resultado"
                  : "Complete los campos requeridos para registrar el resultado"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Exam Info */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <TestTube className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{examData.name}</h3>
                      <p className="text-sm text-gray-600">{examData.type}</p>
                    </div>
                  </div>
                  {examData.referenceRange && (
                    <div className="text-sm">
                      <span className="text-gray-600">Rango de referencia: </span>
                      <span className="font-medium text-gray-900">
                        {examData.referenceRange} {examData.unit}
                      </span>
                    </div>
                  )}
                </div>

                {/* Result Input */}
                <div className="space-y-2">
                  <Label htmlFor="result">
                    Resultado <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        id="result"
                        type="text"
                        placeholder={
                          examData.unit ? `Ej: 95 ${examData.unit}` : "Ingrese el resultado"
                        }
                        value={result}
                        onChange={(e) => handleResultChange(e.target.value)}
                        className={
                          getFieldError("result")
                            ? "border-red-500 focus-visible:ring-red-500"
                            : ""
                        }
                        disabled={isSubmitting}
                      />
                    </div>
                    {examData.unit && (
                      <div className="w-24 flex items-center justify-center bg-gray-100 rounded-lg border border-gray-200 text-sm font-medium text-gray-700">
                        {examData.unit}
                      </div>
                    )}
                  </div>
                  {getFieldError("result") && (
                    <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                      <AlertCircle className="w-4 h-4" />
                      <span>{getFieldError("result")?.message}</span>
                    </div>
                  )}
                  {result &&
                    !getFieldError("result") &&
                    isResultOutOfRange() && (
                      <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-200">
                        <AlertCircle className="w-4 h-4" />
                        <span>
                          <strong>Atención:</strong> El resultado está fuera del rango de
                          referencia normal
                        </span>
                      </div>
                    )}
                </div>

                {/* Observations */}
                <div className="space-y-2">
                  <Label htmlFor="observations">
                    Observaciones (opcional)
                  </Label>
                  <Textarea
                    id="observations"
                    placeholder="Ingrese observaciones adicionales sobre el examen..."
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    rows={4}
                    disabled={isSubmitting}
                  />
                </div>

                {/* Automatic Fields Info */}
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">
                    Información del Registro
                  </h4>
                  {isEditMode ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Registrado por</p>
                          <p className="font-medium text-gray-900">
                            {examData.completedBy}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Fecha de registro</p>
                          <p className="font-medium text-gray-900">
                            {examData.completedAt}
                          </p>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-gray-300">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Editando como</p>
                            <p className="font-medium text-blue-600">
                              {currentLabTechnician.name}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">Fecha de edición</p>
                            <p className="font-medium text-blue-600">
                              {new Date().toLocaleString("es-ES", {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Laboratorista</p>
                        <p className="font-medium text-gray-900">
                          {currentLabTechnician.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Fecha y Hora</p>
                        <p className="font-medium text-gray-900">
                          {new Date().toLocaleString("es-ES", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(`/lab/order/${orderData.id}`)}
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        {isEditMode ? "Actualizando..." : "Guardando..."}
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        {isEditMode ? "Actualizar Resultado" : "Guardar Resultado"}
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Patient Info Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Datos del Paciente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Nombre</p>
                  <p className="font-medium text-gray-900">
                    {orderData.patient.name}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Identificación</p>
                  <p className="font-medium text-gray-900">
                    {orderData.patient.identification}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Edad / Género</p>
                  <p className="font-medium text-gray-900">
                    {orderData.patient.age} años • {orderData.patient.gender}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Orden de Laboratorio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Código</p>
                <p className="font-medium text-gray-900">{orderData.code}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Fecha de Orden</p>
                <p className="font-medium text-gray-900">{orderData.createdAt}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Exámenes Totales</p>
                <p className="font-medium text-gray-900">
                  {orderData.exams.length} exámenes
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
