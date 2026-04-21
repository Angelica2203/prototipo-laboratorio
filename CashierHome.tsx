import { useNavigate } from "react-router";
import { DollarSign, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function CashierHome() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-10 h-10 text-purple-600" />
            </div>
          </div>
          <div>
            <CardTitle className="text-3xl">Módulo de Caja</CardTitle>
            <CardDescription className="text-base mt-2">
              Gestión de cobros y comprobantes de pago
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button
            onClick={() => navigate("/cashier/search-order")}
            className="w-full h-14 bg-purple-600 hover:bg-purple-700 text-lg"
          >
            <DollarSign className="w-5 h-5 mr-2" />
            Gestionar Cobro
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
