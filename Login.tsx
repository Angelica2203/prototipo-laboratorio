import { useState } from "react";
import { useNavigate } from "react-router";
import { Activity, LogIn } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Credenciales de demostración
    const validCredentials = [
      { username: "recepcion", password: "recep123", role: "reception" },
      { username: "laboratorio", password: "lab123", role: "lab" },
      { username: "caja", password: "caja123", role: "cashier" },
    ];

    const user = validCredentials.find(
      (cred) => cred.username === username && cred.password === password
    );

    if (user) {
      // Guardar datos de sesión en localStorage
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("username", username);
      // Redirigir al dashboard
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Activity className="w-10 h-10 text-white" />
            </div>
          </div>
          <div className="text-center">
            <CardTitle className="text-2xl">Sistema de Laboratorio Clínico</CardTitle>
            <CardDescription className="mt-2">
              Ingrese sus credenciales para acceder al sistema
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Usuario</Label>
              <Input
                id="username"
                type="text"
                placeholder="Ingrese su usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11"
              />
            </div>

            <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700">
              <LogIn className="w-4 h-4 mr-2" />
              Iniciar Sesión
            </Button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-xs font-medium text-blue-900 mb-2">
              Credenciales de demostración:
            </p>
            <div className="space-y-1 text-xs text-blue-700">
              <p>• Recepción: recepcion / recep123</p>
              <p>• Laboratorio: laboratorio / lab123</p>
              <p>• Caja: caja / caja123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}