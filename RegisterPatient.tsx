import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { User, ArrowRight, AlertCircle, Search, Edit2, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface PatientData {
  name: string;
  identification: string;
  age: string;
  gender: string;
  phone: string;
  email: string;
}

export function RegisterPatient() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<PatientData>({
    name: "",
    identification: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<Partial<PatientData>>({});
  const [existingPatient, setExistingPatient] = useState<PatientData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [showUpdateSuccess, setShowUpdateSuccess] = useState(false);

  // Buscar paciente existente cuando se ingresa la identificación
  useEffect(() => {
    if (formData.identification.length >= 5 && !isEditMode && !isUpdateMode) {
      searchForExistingPatient(formData.identification);
    } else if (formData.identification.length < 5) {
      setExistingPatient(null);
    }
  }, [formData.identification, isEditMode, isUpdateMode]);

  const searchForExistingPatient = (identification: string) => {
    // Buscar en pacientes registrados
    const patients = JSON.parse(localStorage.getItem("patients") || "[]");
    const foundPatient = patients.find(
      (patient: any) => patient.identification === identification
    );

    if (foundPatient) {
      setExistingPatient(foundPatient);
    } else {
      setExistingPatient(null);
    }
  };

  const handleUseExistingPatient = () => {
    if (existingPatient) {
      setFormData(existingPatient);
      setExistingPatient(null);
      setIsEditMode(false);
      setIsUpdateMode(false);
    }
  };

  const handleEditExistingPatient = () => {
    if (existingPatient) {
      setFormData(existingPatient);
      setIsEditMode(true);
      setIsUpdateMode(true);
      setExistingPatient(null);
    }
  };

  const handleChange = (field: keyof PatientData, value: string) => {
    // Para identificación, solo permitir números
    if (field === "identification") {
      value = value.replace(/\D/g, "");
    }

    setFormData((prev) => ({ ...prev, [field]: value }));

    // Limpiar error del campo al escribir
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<PatientData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Debe ingresar el nombre completo del paciente";
    }

    if (!formData.identification.trim()) {
      newErrors.identification = "Debe ingresar el número de identificación";
    } else if (!/^\d+$/.test(formData.identification)) {
      newErrors.identification = "La identificación debe contener solo números";
    }

    if (!formData.age) {
      newErrors.age = "Debe ingresar la edad del paciente";
    } else if (parseInt(formData.age) < 0 || parseInt(formData.age) > 120) {
      newErrors.age = "La edad ingresada no es válida";
    }

    if (!formData.gender) {
      newErrors.gender = "Debe seleccionar el género del paciente";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Debe ingresar el número de teléfono";
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "El correo electrónico no es válido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdatePatient = () => {
    if (validateForm()) {
      // Actualizar paciente en localStorage
      const patients = JSON.parse(localStorage.getItem("patients") || "[]");
      const patientIndex = patients.findIndex(
        (p: any) => p.identification === formData.identification
      );

      if (patientIndex !== -1) {
        patients[patientIndex] = formData;
      } else {
        patients.push(formData);
      }

      localStorage.setItem("patients", JSON.stringify(patients));

      // Actualizar en todas las órdenes también
      const orders = JSON.parse(localStorage.getItem("generatedOrders") || "[]");
      orders.forEach((order: any) => {
        if (order.patient.identification === formData.identification) {
          order.patient = formData;
        }
      });
      localStorage.setItem("generatedOrders", JSON.stringify(orders));

      // Mostrar mensaje de éxito
      setShowUpdateSuccess(true);
      setIsEditMode(false);
      setIsUpdateMode(false);

      // Ocultar mensaje después de 3 segundos
      setTimeout(() => {
        setShowUpdateSuccess(false);
      }, 3000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isUpdateMode) {
      handleUpdatePatient();
      return;
    }

    if (validateForm()) {
      // Guardar paciente en la lista de pacientes
      const patients = JSON.parse(localStorage.getItem("patients") || "[]");
      const existingIndex = patients.findIndex(
        (p: any) => p.identification === formData.identification
      );

      if (existingIndex === -1) {
        patients.push(formData);
        localStorage.setItem("patients", JSON.stringify(patients));
      }

      // Guardar datos del paciente actual
      localStorage.setItem("currentPatient", JSON.stringify(formData));
      // Navegar a selección de exámenes
      navigate("/reception/select-exams");
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">
                {isEditMode ? "Editar Datos del Paciente" : "Registrar Nuevo Paciente"}
              </CardTitle>
              <CardDescription>
                Complete los datos del paciente para generar una orden de examen
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Información Personal */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Información Personal
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="identification">
                    Número de Identificación <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="identification"
                      placeholder="Ingrese solo números (longitud variable)"
                      value={formData.identification}
                      onChange={(e) => handleChange("identification", e.target.value)}
                      className={errors.identification ? "border-red-500" : ""}
                    />
                    {formData.identification && !existingPatient && (
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  {errors.identification && (
                    <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.identification}
                    </p>
                  )}
                </div>

                {/* Existing Patient Found */}
                {existingPatient && !isEditMode && (
                  <div className="md:col-span-2">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-green-900 mb-2">
                            Paciente Encontrado
                          </h4>
                          <div className="grid md:grid-cols-2 gap-2 text-sm mb-4">
                            <div>
                              <span className="text-green-700 font-medium">Nombre:</span>{" "}
                              <span className="text-green-900">{existingPatient.name}</span>
                            </div>
                            <div>
                              <span className="text-green-700 font-medium">Edad:</span>{" "}
                              <span className="text-green-900">{existingPatient.age} años</span>
                            </div>
                            <div>
                              <span className="text-green-700 font-medium">Género:</span>{" "}
                              <span className="text-green-900">{existingPatient.gender}</span>
                            </div>
                            <div>
                              <span className="text-green-700 font-medium">Teléfono:</span>{" "}
                              <span className="text-green-900">{existingPatient.phone}</span>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <Button
                              type="button"
                              onClick={handleUseExistingPatient}
                              className="bg-green-600 hover:bg-green-700 gap-2"
                              size="sm"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Usar Datos Existentes
                            </Button>
                            <Button
                              type="button"
                              onClick={handleEditExistingPatient}
                              variant="outline"
                              className="gap-2"
                              size="sm"
                            >
                              <Edit2 className="w-4 h-4" />
                              Editar Información
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="md:col-span-2">
                  <Label htmlFor="name">
                    Nombre Completo <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Ej: María Elena García López"
                    value={formData.name}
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
                  <Label htmlFor="age">
                    Edad <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="35"
                    value={formData.age}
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
                    value={formData.gender}
                    onValueChange={(value) => handleChange("gender", value)}
                  >
                    <SelectTrigger className={errors.gender ? "border-red-500" : ""}>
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
              </div>
            </div>

            {/* Información de Contacto */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Información de Contacto
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">
                    Teléfono <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    placeholder="Ingrese el número de teléfono"
                    value={formData.phone}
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
                    value={formData.email}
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

            {/* Botones de acción */}
            <div className="flex justify-between pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFormData({
                    name: "",
                    identification: "",
                    age: "",
                    gender: "",
                    phone: "",
                    email: "",
                  });
                  setIsEditMode(false);
                  setIsUpdateMode(false);
                  setExistingPatient(null);
                  navigate("/dashboard");
                }}
              >
                Cancelar
              </Button>
              {isUpdateMode ? (
                <Button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  Actualizar Paciente
                </Button>
              ) : (
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 gap-2">
                  Continuar a Selección de Exámenes
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Mensaje de éxito después de actualizar */}
      {showUpdateSuccess && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-semibold text-green-900">
                Paciente Actualizado Exitosamente
              </p>
              <p className="text-sm text-green-700">
                Los datos del paciente han sido actualizados correctamente
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Información adicional */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-900">
          <span className="font-semibold">Nota:</span> Todos los campos marcados con{" "}
          <span className="text-red-500">*</span> son obligatorios. El sistema buscará
          automáticamente si el paciente ya está registrado al ingresar su identificación.
        </p>
      </div>
    </div>
  );
}
