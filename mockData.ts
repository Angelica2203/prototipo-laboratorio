export interface Patient {
  id: string;
  name: string;
  identification: string;
  age: number;
  gender: string;
}

export interface Exam {
  id: string;
  orderId: string;
  name: string;
  type: string;
  status: "Pendiente" | "En proceso" | "Completado";
  result?: string;
  unit?: string;
  referenceRange?: string;
  completedBy?: string;
  completedAt?: string;
}

export interface Order {
  id: string;
  code: string;
  patient: Patient;
  exams: Exam[];
  createdAt: string;
}

// Mock data para demostración
export const mockOrders: Order[] = [
  {
    id: "1",
    code: "ORD-2026-001",
    patient: {
      id: "P001",
      name: "María Elena García López",
      identification: "0801-1990-12345",
      age: 36,
      gender: "Femenino",
    },
    exams: [
      {
        id: "E001",
        orderId: "1",
        name: "Hemograma Completo",
        type: "Hematología",
        status: "En proceso",
        unit: "células/μL",
        referenceRange: "4500-11000",
      },
      {
        id: "E002",
        orderId: "1",
        name: "Glucosa en Sangre",
        type: "Química Clínica",
        status: "En proceso",
        unit: "mg/dL",
        referenceRange: "70-100",
      },
      {
        id: "E003",
        orderId: "1",
        name: "Colesterol Total",
        type: "Química Clínica",
        status: "Completado",
        result: "185",
        unit: "mg/dL",
        referenceRange: "<200",
        completedBy: "Dr. Roberto Méndez",
        completedAt: "2026-02-28 09:30",
      },
    ],
    createdAt: "2026-02-28 08:00",
  },
  {
    id: "2",
    code: "ORD-2026-002",
    patient: {
      id: "P002",
      name: "Carlos Alberto Martínez",
      identification: "0801-1985-67890",
      age: 41,
      gender: "Masculino",
    },
    exams: [
      {
        id: "E004",
        orderId: "2",
        name: "Examen General de Orina",
        type: "Urología",
        status: "En proceso",
      },
      {
        id: "E005",
        orderId: "2",
        name: "Creatinina",
        type: "Química Clínica",
        status: "Pendiente",
        unit: "mg/dL",
        referenceRange: "0.7-1.3",
      },
    ],
    createdAt: "2026-02-28 08:15",
  },
];

export const currentLabTechnician = {
  name: "Dr. Roberto Méndez",
  id: "LAB001",
};

// Función para obtener todas las órdenes (mock + generadas en Recepción)
export function getAllOrders(): Order[] {
  try {
    const generatedOrders = localStorage.getItem("generatedOrders");
    if (generatedOrders) {
      const parsedOrders = JSON.parse(generatedOrders);
      
      // Convertir órdenes de Recepción al formato del laboratorio
      const convertedOrders: Order[] = parsedOrders.map((order: any, index: number) => {
        const orderId = `GEN${index + 100}`;
        
        return {
          id: orderId,
          code: order.code,
          patient: {
            id: `P${orderId}`,
            name: order.patient.name,
            identification: order.patient.identification,
            age: parseInt(order.patient.age),
            gender: order.patient.gender,
          },
          exams: order.exams.map((exam: any, examIndex: number) => ({
            id: `E${orderId}${examIndex}`,
            orderId: orderId,
            name: exam.name,
            type: exam.type,
            status: order.status === "Completado" ? "Completado" : "En proceso" as "Pendiente" | "En proceso" | "Completado",
            unit: exam.unit,
            referenceRange: exam.referenceRange,
          })),
          createdAt: new Date(order.createdAt).toLocaleString("es-HN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
      });
      
      return [...mockOrders, ...convertedOrders];
    }
  } catch (error) {
    console.error("Error loading generated orders:", error);
  }
  
  return mockOrders;
}