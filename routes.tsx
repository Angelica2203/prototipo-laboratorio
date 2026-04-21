import { createBrowserRouter } from "react-router";
import { ReceptionLayout } from "./components/ReceptionLayout";
import { CashierLayout } from "./components/CashierLayout";
import { Layout } from "./components/Layout";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { NotFound } from "./components/NotFound";
import { ErrorBoundary } from "./components/ErrorBoundary";

// Reception Components
import { ReceptionHome } from "./components/ReceptionHome";
import { RegisterPatientSimple } from "./components/RegisterPatientSimple";
import { SelectExamsSimple } from "./components/SelectExamsSimple";
import { GenerateOrderSimple } from "./components/GenerateOrderSimple";

// Cashier Components
import { CashierHome } from "./components/CashierHome";
import { PaymentSearchOrder } from "./components/PaymentSearchOrder";
import { PaymentOrderDetailSimple } from "./components/PaymentOrderDetailSimple";
import { PaymentConfirmation } from "./components/PaymentConfirmation";
import { PaymentReceiptSimple } from "./components/PaymentReceiptSimple";

// Lab Components
import { LabHome } from "./components/LabHome";
import { LabSearchOrder } from "./components/LabSearchOrder";
import { LabExamsList } from "./components/LabExamsList";
import { LabEnterResult } from "./components/LabEnterResult";
import { LabResultConfirmation } from "./components/LabResultConfirmation";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, Component: Login },
      { path: "login", Component: Login },
      { path: "dashboard", Component: Dashboard },
      {
        path: "reception",
        Component: ReceptionLayout,
        children: [
          { index: true, Component: ReceptionHome },
          { path: "register-patient", Component: RegisterPatientSimple },
          { path: "select-exams", Component: SelectExamsSimple },
          { path: "generate-order", Component: GenerateOrderSimple },
        ],
      },
      {
        path: "lab",
        Component: Layout,
        children: [
          { index: true, Component: LabHome },
          { path: "search-order", Component: LabSearchOrder },
          { path: "order-exams/:orderId", Component: LabExamsList },
          { path: "enter-result/:examId", Component: LabEnterResult },
          { path: "result-confirmation/:examId", Component: LabResultConfirmation },
        ],
      },
      {
        path: "cashier",
        Component: CashierLayout,
        children: [
          { index: true, Component: CashierHome },
          { path: "search-order", Component: PaymentSearchOrder },
          { path: "order-detail/:orderId", Component: PaymentOrderDetailSimple },
          { path: "payment-confirmation/:paymentId", Component: PaymentConfirmation },
          { path: "receipt/:paymentId", Component: PaymentReceiptSimple },
        ],
      },
      { path: "*", Component: NotFound },
    ],
  },
]);