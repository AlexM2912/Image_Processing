import { useState } from "react";
import { motion } from "motion/react";
import {
  User,
  Calendar,
  Settings,
  Shield,
  Bell,
  Save,
  Image as ImageIcon,
  Clock,
  Award,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(false);

  const stats = [
    { label: "Imágenes Procesadas", value: "0", icon: ImageIcon, color: "cyan" },
    { label: "Total de Lotes", value: "0", icon: Clock, color: "purple" },
    { label: "Tasa de Éxito", value: "--", icon: Award, color: "green" },
    { label: "Miembro Desde", value: "--", icon: Calendar, color: "blue" },
  ];

  const recentActivity: { date: string; action: string; batch: string }[] = [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2 text-cyan-400 glow-text-cyan">Configuración de Perfil</h1>
        <p className="text-muted-foreground">Gestiona tu cuenta y preferencias</p>
      </div>

      {/* Profile Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="bg-card border-border border-glow">
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center glow-cyan">
                <User className="w-12 h-12 text-foreground" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl mb-1">{name || "Sin nombre"}</h2>
                <p className="text-muted-foreground mb-3">{email || "Sin correo asociado"}</p>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm">
                    Plan Pro
                  </span>
                  <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm">
                    Verificado
                  </span>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-foreground">
                <Settings className="w-5 h-5 mr-2" />
                Editar Perfil
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <h3 className="text-xl mt-1">{stat.value}</h3>
                    </div>
                    <Icon
                      className={`w-8 h-8 ${
                        stat.color === "cyan" ? "text-cyan-400" :
                        stat.color === "purple" ? "text-purple-400" :
                        stat.color === "green" ? "text-green-400" :
                        "text-blue-400"
                      }`}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Settings Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Tabs defaultValue="account" className="space-y-6">
          <TabsList className="bg-card border border-border p-1">
            <TabsTrigger value="account" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <User className="w-4 h-4 mr-2" />
              Cuenta
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <Bell className="w-4 h-4 mr-2" />
              Notificaciones
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <Shield className="w-4 h-4 mr-2" />
              Seguridad
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              <Clock className="w-4 h-4 mr-2" />
              Actividad
            </TabsTrigger>
          </TabsList>

          {/* Account Tab */}
          <TabsContent value="account">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-cyan-400" />
                  Información de la Cuenta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Nombre Completo</label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nombre completo"
                      className="bg-background border-border text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Correo Electrónico</label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@dominio.com"
                      className="bg-background border-border text-foreground"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Empresa</label>
                  <Input
                    placeholder="Nombre de tu empresa"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Biografía</label>
                  <textarea
                    rows={4}
                    placeholder="Cuéntanos sobre ti..."
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none"
                  />
                </div>
                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-foreground">
                    <Save className="w-5 h-5 mr-2" />
                    Guardar Cambios
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-purple-400" />
                  Preferencias de Notificaciones
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="mb-1">Notificaciones Push</h4>
                    <p className="text-sm text-muted-foreground">Recibe notificaciones sobre el procesamiento de lotes</p>
                  </div>
                  <Switch checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="mb-1">Notificaciones por Email</h4>
                    <p className="text-sm text-muted-foreground">Recibe actualizaciones por email sobre tus lotes</p>
                  </div>
                  <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="mb-1">Alertas de Procesamiento</h4>
                    <p className="text-sm text-muted-foreground">Notificar cuando el procesamiento esté completo</p>
                  </div>
                  <Switch checked={false} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="mb-1">Notificaciones de Errores</h4>
                    <p className="text-sm text-muted-foreground">Alertar sobre errores de procesamiento</p>
                  </div>
                  <Switch checked={false} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Configuración de Seguridad
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Contraseña Actual</label>
                  <Input
                    type="password"
                    placeholder="Ingresa tu contraseña actual"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Nueva Contraseña</label>
                  <Input
                    type="password"
                    placeholder="Ingresa tu nueva contraseña"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Confirmar Nueva Contraseña</label>
                  <Input
                    type="password"
                    placeholder="Confirma tu nueva contraseña"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-green-500 to-cyan-600 hover:from-green-600 hover:to-cyan-700 text-foreground">
                    Actualizar Contraseña
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  Actividad Reciente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.length > 0 ? recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-cyan-500/50 transition-all"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div>
                        <p className="mb-1">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.batch}</p>
                      </div>
                      <div className="text-sm text-muted-foreground">{activity.date}</div>
                    </motion.div>
                  )) : (
                    <div className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
                      La actividad reciente del usuario aparecerá aquí cuando haya datos reales.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
