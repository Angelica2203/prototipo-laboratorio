import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function LabSearchOrder() {
  const navigate = useNavigate();
  const [orderCode, setOrderCode] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/lab/order-exams/${orderCode}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Search className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Buscar Orden por Código</CardTitle>
              <CardDescription>
                Ingrese el código de orden para registrar resultados
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-6">
            <div>
              <Label htmlFor="orderCode">Código de Orden</Label>
              <Input
                id="orderCode"
                placeholder="Ej: ORD-2026-001"
                value={orderCode}
                onChange={(e) => setOrderCode(e.target.value)}
                className="h-12 text-lg"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-green-600 hover:bg-green-700 gap-2"
            >
              Buscar Orden
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
