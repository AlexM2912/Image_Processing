import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import logoImage from "figma:asset/8706927608ddbbd47a060a574b03f5a888a6cffb.png";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate("/app");
  };

  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl overflow-hidden mb-4"
            animate={{
              boxShadow: [
                "0 0 20px rgba(0, 212, 255, 0.3)",
                "0 0 40px rgba(0, 212, 255, 0.5)",
                "0 0 20px rgba(0, 212, 255, 0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <img src={logoImage} alt="Logo" className="w-full h-full object-cover" />
          </motion.div>
          <h1 className="text-4xl mb-2 text-cyan-400 glow-text-cyan">VISIONIX</h1>
          <p className="text-muted-foreground">Plataforma Distribuida de Procesamiento de Imágenes</p>
        </div>

        {/* Login form */}
        <motion.div
          className="bg-card border border-border rounded-2xl p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl mb-6 text-center text-cyan-400 glow-text-cyan">Bienvenido</h2>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="tu@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:ring-cyan-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-muted-foreground mb-2">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:ring-cyan-500/20"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="rounded border-border bg-background" />
                Recordarme
              </label>
              <a href="#" className="text-cyan-400 hover:text-cyan-300">¿Olvidaste tu contraseña?</a>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white h-12 text-base glow-cyan"
            >
              Iniciar Sesión
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            ¿No tienes una cuenta?{" "}
            <Link to="/register" className="text-cyan-400 hover:text-cyan-300">
              Crear una
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {[
            { label: "Imágenes Procesadas", value: "2.5M+" },
            { label: "Usuarios Activos", value: "50K+" },
            { label: "Disponibilidad", value: "99.9%" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-lg text-cyan-400">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}