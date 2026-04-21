import { useState } from "react";
import { useNavigate } from "react-router";
import { DollarSign, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Order } from "../data/mockData";

interface RegisterPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  totalAmount: number;
}

export function RegisterPaymentDialog({
  open,
  onOpenChange,
  order,
  totalAmount,
}: RegisterPaymentDialogProps) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [amountReceived, setAmountReceived] = useState("");
  const [error, setError] = useState("");

  const handleConfirmPayment = () => {
    setError("");

    // Validaciones
    if (!paymentMethod) {
      setError("Debe seleccionar un método de pago antes de continuar");
      return;
    }

    if (!amountReceived) {
      setError("Debe ingresar el monto recibido del paciente");
      return;
    }

    const receivedAmount = parseFloat(amountReceived);

    if (isNaN(receivedAmount) || receivedAmount <= 0) {
      setError("El monto ingresado no es válido. Verifique el valor e intente nuevamente");
      return;
    }

    if (receivedAmount < totalAmount) {
      setError(`El monto recibido (L. ${receivedAmount.toFixed(2)}) no es suficiente. El total a pagar es de L. ${totalAmount.toFixed(2)}`);
      return;
    }

    // Registrar el pago
    const payment = {
      id: `PAY-${Date.now()}`,
      orderId: order.id,
      orderCode: order.code,
      patientName: order.patient.name,
      patientIdentification: order.patient.identification,
      totalAmount: totalAmount,
      amountReceived: receivedAmount,
      change: receivedAmount - totalAmount,
      paymentMethod: paymentMethod,
      date: new Date().toISOString(),
      cashier: localStorage.getItem("username") || "Cajero",
      exams: order.exams,
    };

    // Guardar en localStorage
    const existingPayments = JSON.parse(localStorage.getItem("payments") || "[]");
    existingPayments.push(payment);
    localStorage.setItem("payments", JSON.stringify(existingPayments));

    // Navegar a la pantalla de confirmación
    navigate(`/cashier/payment-success/${payment.id}`);
    onOpenChange(false);
  };

  const handleAmountChange = (value: string) => {
    setAmountReceived(value);
    setError("");
  };

  const handleQuickAmount = () => {
    setAmountReceived(totalAmount.toString());
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-blue-600" />
            Registrar Pago
          </DialogTitle>
          <DialogDescription>
            Complete la información para procesar el pago
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Total a Pagar Display */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-700 mb-1">Total a Pagar</p>
            <p className="text-3xl font-bold text-blue-600">
              L. {totalAmount.toFixed(2)}
            </p>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <Label htmlFor="paymentMethod">
              Método de Pago <span className="text-red-500">*</span>
            </Label>
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger className={error && !paymentMethod ? "border-red-500" : ""}>
                <SelectValue placeholder="Seleccione el método de pago" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Efectivo">Efectivo</SelectItem>
                <SelectItem value="Tarjeta">Tarjeta de Crédito/Débito</SelectItem>
                <SelectItem value="Transferencia">Transferencia Bancaria</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amount Received */}
          <div className="space-y-2">
            <Label htmlFor="amountReceived">
              Monto Recibido <span className="text-red-500">*</span>
            </Label>
            <div className="flex gap-2">
              <Input
                id="amountReceived"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amountReceived}
                onChange={(e) => handleAmountChange(e.target.value)}
                className={error && !amountReceived ? "border-red-500" : ""}
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleQuickAmount}
                className="whitespace-nowrap"
              >
                Monto Exacto
              </Button>
            </div>
          </div>

          {/* Change Display */}
          {amountReceived && parseFloat(amountReceived) >= totalAmount && (
            <div className="p-3 bg-green-50 rounded-lg border border-green-200 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm text-green-700">Cambio a devolver:</p>
                <p className="text-xl font-bold text-green-600">
                  L. {(parseFloat(amountReceived) - totalAmount).toFixed(2)}
                </p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={handleConfirmPayment}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            Confirmar Pago
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
