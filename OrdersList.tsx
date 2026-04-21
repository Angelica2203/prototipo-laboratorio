import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { FileText, Eye, Printer, Search, Filter, Edit2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Order {
  code: string;
  patient: any;
  exams: any[];
  total: number;
  createdAt: string;
  createdBy: string;
  status: string;
}

export function OrdersList() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    // Cargar órdenes generadas desde localStorage
    const savedOrders = localStorage.getItem("generatedOrders");
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.patient.identification.includes(searchTerm);

    const matchesStatus =
      filterStatus === "all" || order.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("es-HN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl">Órdenes Generadas</CardTitle>
              <CardDescription>
                Lista de todas las órdenes de examen registradas
              </CardDescription>
            </div>
            <Button
              onClick={() => navigate("/reception/register-patient")}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Nueva Orden
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filtros */}
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por código, nombre o identificación..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="En proceso">En proceso</SelectItem>
                <SelectItem value="Completado">Completado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Lista de órdenes */}
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {orders.length === 0
                  ? "No hay órdenes registradas"
                  : "No se encontraron órdenes con los filtros seleccionados"}
              </p>
              {orders.length === 0 && (
                <Button
                  onClick={() => navigate("/reception/register-patient")}
                  className="mt-4 bg-blue-600 hover:bg-blue-700"
                >
                  Crear Primera Orden
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.code}
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg text-blue-600">
                          {order.code}
                        </h3>
                        <Badge
                          variant={
                            order.status === "Completado"
                              ? "default"
                              : order.status === "En proceso"
                              ? "secondary"
                              : "outline"
                          }
                          className={
                            order.status === "Completado"
                              ? "bg-green-100 text-green-700"
                              : order.status === "En proceso"
                              ? "bg-orange-100 text-orange-700"
                              : ""
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Paciente</p>
                          <p className="font-semibold">{order.patient.name}</p>
                          <p className="text-gray-600">
                            {order.patient.identification}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Exámenes</p>
                          <p className="font-semibold">
                            {order.exams.length} examen(es)
                          </p>
                          <p className="text-gray-600">
                            Total: L. {order.total}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Registrado</p>
                          <p className="font-semibold">{formatDate(order.createdAt)}</p>
                          <p className="text-gray-600">Por: {order.createdBy}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/reception/edit-order/${order.code}`)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Printer className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Estadísticas */}
          {orders.length > 0 && (
            <div className="grid md:grid-cols-3 gap-4 mt-6 pt-6 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{orders.length}</p>
                <p className="text-sm text-gray-500">Total de Órdenes</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">
                  {orders.filter((o) => o.status === "Pendiente").length}
                </p>
                <p className="text-sm text-gray-500">Pendientes</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {orders.filter((o) => o.status === "Completado").length}
                </p>
                <p className="text-sm text-gray-500">Completadas</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
