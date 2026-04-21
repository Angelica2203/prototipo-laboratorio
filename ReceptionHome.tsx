import { useNavigate } from "react-router";
import { UserPlus, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function ReceptionHome() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
              <UserPlus className="w-10 h-10 text-blue-600" />
            </div>
          </div>
          <div>
            <CardTitle className="text-3xl">Módulo de Recepción</CardTitle>
            <CardDescription className="text-base mt-2">
              Registro de pacientes y generación de órdenes
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button
            onClick={() => navigate("/reception/register-patient")}
            className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-lg"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Registrar Paciente
          </Button>

          <Button
            onClick={() => navigate("/dashboard")}
            variant="outline"
            className="w-full h-12"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
