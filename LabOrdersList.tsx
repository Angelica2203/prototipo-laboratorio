import { useState } from "react";
import { useNavigate } from "react-router";
import { FileText, Eye, Search, Filter } from "lucide-react";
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
import { getAllOrders } from "../data/mockData";

export function LabOrdersList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const allOrders = getAllOrders();

  const filteredOrders = allOrders.filter((order) => {
    const matchesSearch =
      order.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.patient.identification.includes(searchTerm);

    // Calcular el estado general de la orden basado en los exámenes
    const hasInProgress = order.exams.some((e) => e.status === "En proceso");
    const hasCompleted = order.exams.some((e) => e.status === "Completado");
    const allCompleted = order.exams.every((e) => e.status === "Completado");
    const allPending = order.exams.every((e) => e.status === "Pendiente");

    let orderStatus = "Pendiente";
    if (allCompleted) {
      orderStatus = "Completado";
    } else if (hasInProgress || hasCompleted) {
      orderStatus = "En proceso";
    } else if (allPending) {
      orderStatus = "Pendiente";
    }

    const matchesStatus = filterStatus === "all" || orderStatus === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString: string) => {
    return dateString;
  };

  const getOrderStatus = (order: any) => {
    const allCompleted = order.exams.every((e: any) => e.status === "Completado");
    const hasInProgress = order.exams.some((e: any) => e.status === "En proceso");
    const hasCompleted = order.exams.some((e: any) => e.status === "Completado");

    if (allCompleted) return "Completado";
    if (hasInProgress || hasCompleted) return "En proceso";
    return "Pendiente";
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completado":
        return (
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
            Completado
          </Badge>
        );
      case "En proceso":
        return (
          <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
            En proceso
          </Badge>
        );
      case "Pendiente":
        return (
          <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">
            Pendiente
          </Badge>
        );
      default:
        return null;
    }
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
              <CardTitle className="text-2xl">Órdenes de Laboratorio</CardTitle>
              <CardDescription>
                Lista de todas las órdenes disponibles para procesar
              </CardDescription>
            </div>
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
                {allOrders.length === 0
                  ? "No hay órdenes disponibles en el sistema"
                  : "No se encontraron órdenes que coincidan con los criterios de búsqueda"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const orderStatus = getOrderStatus(order);
                return (
                  <div
                    key={order.id}
                    className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => navigate(`/lab/order/${order.id}`)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-lg text-blue-600">
                            {order.code}
                          </h3>
                          {getStatusBadge(orderStatus)}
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
                            <div className="flex gap-2 text-xs mt-1">
                              {order.exams.filter((e) => e.status === "En proceso").length >
                                0 && (
                                <span className="text-blue-600">
                                  {order.exams.filter((e) => e.status === "En proceso").length}{" "}
                                  en proceso
                                </span>
                              )}
                              {order.exams.filter((e) => e.status === "Completado").length >
                                0 && (
                                <span className="text-green-600">
                                  {order.exams.filter((e) => e.status === "Completado").length}{" "}
                                  completados
                                </span>
                              )}
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-500">Fecha de registro</p>
                            <p className="font-semibold">{formatDate(order.createdAt)}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/lab/order/${order.id}`);
                          }}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Estadísticas */}
          {allOrders.length > 0 && (
            <div className="grid md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{allOrders.length}</p>
                <p className="text-sm text-gray-500">Total de Órdenes</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-600">
                  {allOrders.filter((o) => getOrderStatus(o) === "Pendiente").length}
                </p>
                <p className="text-sm text-gray-500">Pendientes</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">
                  {allOrders.filter((o) => getOrderStatus(o) === "En proceso").length}
                </p>
                <p className="text-sm text-gray-500">En Proceso</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {allOrders.filter((o) => getOrderStatus(o) === "Completado").length}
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
