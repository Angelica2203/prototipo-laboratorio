import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  FileText,
  User,
  CheckCircle,
  ArrowLeft,
  Plus,
  X,
  AlertCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";

interface PatientData {
  name: string;
  identification: string;
  age: string;
  gender: string;
  phone: string;
  email: string;
}

interface ExamOption {
  id: string;
  name: string;
  type: string;
  price: number;
}

const availableExams: ExamOption[] = [
  { id: "EX001", name: "Hemograma Completo", type: "Hematología", price: 250 },
  { id: "EX002", name: "Glucosa en Sangre", type: "Química Clínica", price: 150 },
  { id: "EX003", name: "Colesterol Total", type: "Química Clínica", price: 200 },
  { id: "EX004", name: "Triglicéridos", type: "Química Clínica", price: 200 },
  { id: "EX005", name: "Creatinina", type: "Química Clínica", price: 180 },
  { id: "EX006", name: "Examen General de Orina", type: "Urología", price: 100 },
  { id: "EX007", name: "Perfil Hepático", type: "Química Clínica", price: 400 },
  { id: "EX008", name: "Perfil Renal", type: "Química Clínica", price: 350 },
  { id: "EX009", name: "Perfil Tiroideo", type: "Endocrinología", price: 500 },
  { id: "EX010", name: "Ácido Úrico", type: "Química Clínica", price: 150 },
];

export function EditOrder() {
  const { orderCode } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [patientData, setPatientData] = useState<PatientData>({
    name: "",
    identification: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
  });
  const [existingExams, setExistingExams] = useState<any[]>([]);
  const [newExamsIds, setNewExamsIds] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<PatientData>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Cargar orden desde localStorage
    const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const foundOrder = orders.find((o: any) => o.code === orderCode);

    if (foundOrder) {
      setOrder(foundOrder);
      setPatientData(foundOrder.patient);
      setExistingExams(foundOrder.exams);
    } else {
      navigate("/reception/orders");
    }
  }, [orderCode, navigate]);

  const handleChange = (field: keyof PatientData, value: string) => {
    // Para identificación, solo permitir números
    if (field === "identification") {
      value = value.replace(/\D/g, "");
    }

    setPatientData((prev) => ({ ...prev, [field]: value }));

    // Limpiar error del campo al escribir
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<PatientData> = {};

    if (!patientData.name.trim()) {
      newErrors.name = "Debe ingresar el nombre completo del paciente";
    }

    if (!patientData.identification.trim()) {
      newErrors.identification = "Debe ingresar el número de identificación";
    } else if (!/^\d+$/.test(patientData.identification)) {
      newErrors.identification = "La identificación debe contener solo números";
    }

    if (!patientData.age) {
      newErrors.age = "Debe ingresar la edad del paciente";
    } else if (parseInt(patientData.age) < 0 || parseInt(patientData.age) > 120) {
      newErrors.age = "La edad ingresada no es válida";
    }

    if (!patientData.gender) {
      newErrors.gender = "Debe seleccionar el género del paciente";
    }

    if (!patientData.phone.trim()) {
      newErrors.phone = "Debe ingresar el número de teléfono";
    }

    if (patientData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientData.email)) {
      newErrors.email = "El correo electrónico no es válido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleToggleExam = (examId: string) => {
    setNewExamsIds((prev) =>
      prev.includes(examId)
        ? prev.filter((id) => id !== examId)
        : [...prev, examId]
    );
  };

  const handleUpdateOrder = () => {
    if (!validateForm()) {
      return;
    }

    // Preparar nuevos exámenes
    const newExams = availableExams
      .filter((exam) => newExamsIds.includes(exam.id))
      .map((exam) => ({
        ...exam,
        status: "En proceso",
        id: `${orderCode}-${exam.id}-${Date.now()}`,
      }));

    // Combinar exámenes existentes con nuevos
    const allExams = [...existingExams, ...newExams];

    // Calcular nuevo total
    const newTotal = allExams.reduce((sum, exam) => sum + (exam.price || 0), 0);

    // Actualizar orden
    const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
    const orderIndex = orders.findIndex((o: any) => o.code === orderCode);

    if (orderIndex !== -1) {
      orders[orderIndex] = {
        ...orders[orderIndex],
        patient: patientData,
        exams: allExams,
        total: newTotal,
      };

      localStorage.setItem("generatedOrders", JSON.stringify(orders));

      // Actualizar también en la lista de pacientes
      const patients = JSON.parse(localStorage.getItem("patients") || "[]");
      const patientIndex = patients.findIndex(
        (p: any) => p.identification === patientData.identification
      );

      if (patientIndex !== -1) {
        patients[patientIndex] = patientData;
      } else {
        patients.push(patientData);
      }

      localStorage.setItem("patients", JSON.stringify(patients));

      // Mostrar mensaje de éxito
      setShowSuccess(true);
      setTimeout(() => {
        navigate("/reception/orders");
      }, 2000);
    }
  };

  if (!order) {
    return null;
  }

  const newExams = availableExams.filter((exam) => newExamsIds.includes(exam.id));
  const newExamsTotal = newExams.reduce((sum, exam) => sum + exam.price, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate("/reception/orders")}
        className="text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a Órdenes
      </Button>

      {showSuccess ? (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="py-12">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-green-900 mb-2">
                  Orden Actualizada Exitosamente
                </h2>
                <p className="text-green-700">
                  Los cambios se han guardado correctamente
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Editar Orden</CardTitle>
                  <CardDescription>
                    Código de orden: {orderCode}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Datos del Paciente */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Datos del Paciente
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <Label htmlFor="name">
                        Nombre Completo <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="Ej: María Elena García López"
                        value={patientData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && (
                        <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="identification">
                        Número de Identificación{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="identification"
                        placeholder="Ingrese solo números"
                        value={patientData.identification}
                        onChange={(e) =>
                          handleChange("identification", e.target.value)
                        }
                        className={errors.identification ? "border-red-500" : ""}
                      />
                      {errors.identification && (
                        <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.identification}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="age">
                        Edad <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="age"
                        type="number"
                        placeholder="35"
                        value={patientData.age}
                        onChange={(e) => handleChange("age", e.target.value)}
                        className={errors.age ? "border-red-500" : ""}
                        min="0"
                        max="120"
                      />
                      {errors.age && (
                        <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.age}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="gender">
                        Género <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={patientData.gender}
                        onValueChange={(value) => handleChange("gender", value)}
                      >
                        <SelectTrigger
                          className={errors.gender ? "border-red-500" : ""}
                        >
                          <SelectValue placeholder="Seleccione el género" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Masculino">Masculino</SelectItem>
                          <SelectItem value="Femenino">Femenino</SelectItem>
                          <SelectItem value="Otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.gender && (
                        <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.gender}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="phone">
                        Teléfono <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="phone"
                        placeholder="Ingrese el número de teléfono"
                        value={patientData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className={errors.phone ? "border-red-500" : ""}
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email">Correo Electrónico (Opcional)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="correo@ejemplo.com"
                        value={patientData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className={errors.email ? "border-red-500" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Exámenes Actuales */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Exámenes Actuales
                  </h3>
                  <div className="space-y-2">
                    {existingExams.map((exam, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{exam.name}</p>
                          <p className="text-sm text-gray-500">{exam.type}</p>
                        </div>
                        <p className="font-semibold text-blue-600">
                          L. {exam.price}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Agregar Nuevos Exámenes (Opcional) */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Agregar Nuevos Exámenes (Opcional)
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {availableExams.map((exam) => {
                      const isSelected = newExamsIds.includes(exam.id);
                      const alreadyInOrder = existingExams.some(
                        (e) => e.name === exam.name
                      );

                      return (
                        <div
                          key={exam.id}
                          onClick={() =>
                            !alreadyInOrder && handleToggleExam(exam.id)
                          }
                          className={`p-3 border rounded-lg cursor-pointer transition-all ${
                            alreadyInOrder
                              ? "bg-gray-100 opacity-50 cursor-not-allowed"
                              : isSelected
                              ? "border-blue-500 bg-blue-50"
                              : "hover:border-blue-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-sm">{exam.name}</p>
                              <p className="text-xs text-gray-500">{exam.type}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-blue-600">
                                L. {exam.price}
                              </span>
                              {alreadyInOrder ? (
                                <Badge
                                  variant="outline"
                                  className="text-xs bg-gray-200"
                                >
                                  Ya incluido
                                </Badge>
                              ) : isSelected ? (
                                <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                                  <CheckCircle className="w-3 h-3 text-white" />
                                </div>
                              ) : (
                                <div className="w-5 h-5 border-2 border-gray-300 rounded"></div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {newExamsIds.length > 0 && (
                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-900">
                          Nuevos exámenes seleccionados: {newExamsIds.length}
                        </span>
                        <span className="text-lg font-bold text-green-600">
                          + L. {newExamsTotal}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Botones de acción */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/reception/orders")}
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={handleUpdateOrder}
                    className="bg-green-600 hover:bg-green-700 gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Actualizar Orden
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
