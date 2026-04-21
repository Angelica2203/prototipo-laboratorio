import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Calendar, User, CreditCard, TestTube } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { getAllOrders } from "../data/mockData";

export function OrderDetail() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar datos de la orden desde localStorage
  useEffect(() => {
    loadOrderData();
  }, [orderId]);

  const loadOrderData = () => {
    setIsLoading(true);
    const allOrders = getAllOrders();
    const foundOrder = allOrders.find((o) => o.id === orderId);
    setOrder(foundOrder || null);
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">Cargando...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No se encontró la orden solicitada</p>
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
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate("/lab")}
        className="text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a búsqueda
      </Button>

      {/* Patient Information Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Información del Paciente</CardTitle>
              <CardDescription>Orden #{order.code}</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              {order.createdAt}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Nombre</p>
                <p className="font-medium text-gray-900">
                  {order.patient.name}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Identificación</p>
                <p className="font-medium text-gray-900">
                  {order.patient.identification}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Edad</p>
                <p className="font-medium text-gray-900">
                  {order.patient.age} años
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Género</p>
                <p className="font-medium text-gray-900">
                  {order.patient.gender}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exams List Card */}
      <Card>
        <CardHeader>
          <CardTitle>Exámenes de la Orden</CardTitle>
          <CardDescription>
            Gestione los resultados de los exámenes asociados a esta orden
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {order.exams.length === 0 ? (
              <div className="text-center py-8">
                <TestTube className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">
                  No hay exámenes asociados a esta orden
                </p>
              </div>
            ) : (
              order.exams.map((exam) => (
                <div
                  key={exam.id}
                  className={`p-4 border rounded-lg transition-all ${
                    exam.status === "Completado"
                      ? "border-green-200 bg-green-50"
                      : exam.status === "En proceso"
                      ? "border-blue-200 bg-blue-50 hover:border-blue-300"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          exam.status === "Completado"
                            ? "bg-green-100"
                            : "bg-blue-100"
                        }`}
                      >
                        <TestTube
                          className={`w-6 h-6 ${
                            exam.status === "Completado"
                              ? "text-green-600"
                              : "text-blue-600"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-medium text-gray-900">
                            {exam.name}
                          </h3>
                          {getStatusBadge(exam.status)}
                        </div>
                        <p className="text-sm text-gray-500">{exam.type}</p>
                        {exam.completedBy && (
                          <div className="mt-2 text-xs text-gray-600 bg-white rounded px-2 py-1 inline-block">
                            Completado por {exam.completedBy} • {exam.completedAt}
                          </div>
                        )}
                        {exam.result && (
                          <div className="mt-2">
                            <span className="text-sm text-gray-600">
                              Resultado:{" "}
                            </span>
                            <span className="text-sm font-semibold text-gray-900">
                              {exam.result} {exam.unit}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      {exam.status === "Completado" ? (
                        <Button
                          onClick={() => navigate(`/lab/exam/${exam.id}`)}
                          size="sm"
                          variant="outline"
                          className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                        >
                          Editar Resultado
                        </Button>
                      ) : exam.status === "En proceso" ? (
                        <Button
                          onClick={() => navigate(`/lab/exam/${exam.id}`)}
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Registrar Resultado
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm" disabled>
                          Pendiente
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  <span className="text-gray-600">
                    En proceso:{" "}
                    <span className="font-semibold text-blue-600">
                      {order.exams.filter((e) => e.status === "En proceso").length}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-gray-600">
                    Completados:{" "}
                    <span className="font-semibold text-green-600">
                      {order.exams.filter((e) => e.status === "Completado").length}
                    </span>
                  </span>
                </div>
              </div>
              <span className="text-gray-900 font-medium">
                Total: {order.exams.length} exámenes
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}