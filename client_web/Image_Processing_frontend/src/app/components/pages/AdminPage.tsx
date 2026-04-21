import { motion } from "motion/react";
import {
  Server,
  Activity,
  Database,
  Cpu,
  HardDrive,
  CheckCircle2,
  RefreshCw,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Progress } from "../ui/progress";

interface Node {
  id: string;
  name: string;
  status: "online" | "offline" | "maintenance";
  location: string;
  cpu: number;
  memory: number;
  disk: number;
  uptime: string;
  processedToday: number;
}

const nodes: Node[] = [];

const systemMetricsData: { time: string; cpu: number; memory: number; requests: number }[] = [];

const systemLogs: { time: string; level: "info" | "warning" | "error" | "success"; service: string; message: string }[] = [];

export function AdminPage() {
  const onlineNodes = nodes.filter(n => n.status === "online").length;
  const offlineNodes = nodes.filter(n => n.status === "offline").length;
  const totalProcessed = nodes.reduce((sum, n) => sum + n.processedToday, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2 text-cyan-400 glow-text-cyan">Administración del Sistema</h1>
          <p className="text-muted-foreground">Monitorea y gestiona la infraestructura distribuida</p>
        </div>
        <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-foreground glow-cyan">
          <RefreshCw className="w-5 h-5 mr-2" />
          Actualizar Datos
        </Button>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total de Nodos", value: nodes.length, icon: Server, color: "blue", detail: `${onlineNodes} en línea` },
          { label: "Nodos en Línea", value: onlineNodes, icon: CheckCircle2, color: "green", detail: `${offlineNodes} fuera de línea` },
          { label: "Procesadas Hoy", value: totalProcessed.toLocaleString(), icon: Activity, color: "cyan", detail: "--" },
          { label: "Salud del Sistema", value: "--", icon: Zap, color: "purple", detail: "Sin telemetría disponible" },
        ].map((stat, index) => {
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
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <h3 className="text-2xl mb-1">{stat.value}</h3>
                      <p className="text-xs text-muted-foreground">{stat.detail}</p>
                    </div>
                    <div className={`p-2 rounded-lg ${
                      stat.color === "green" ? "bg-green-500/10" :
                      stat.color === "cyan" ? "bg-cyan-500/10" :
                      stat.color === "purple" ? "bg-purple-500/10" :
                      "bg-blue-500/10"
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        stat.color === "green" ? "text-green-400" :
                        stat.color === "cyan" ? "text-cyan-400" :
                        stat.color === "purple" ? "text-purple-400" :
                        "text-blue-400"
                      }`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                Uso de CPU y Memoria
              </CardTitle>
            </CardHeader>
            <CardContent>
              {systemMetricsData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={systemMetricsData}>
                    <defs>
                      <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorMemory" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e1e28" />
                    <XAxis dataKey="time" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#121218",
                        border: "1px solid #1e1e28",
                        borderRadius: "8px",
                      }}
                    />
                    <Area type="monotone" dataKey="cpu" stroke="#00d4ff" fillOpacity={1} fill="url(#colorCpu)" />
                    <Area type="monotone" dataKey="memory" stroke="#9333ea" fillOpacity={1} fill="url(#colorMemory)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
                  Sin métricas del sistema
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                Volumen de Solicitudes
              </CardTitle>
            </CardHeader>
            <CardContent>
              {systemMetricsData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={systemMetricsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e1e28" />
                    <XAxis dataKey="time" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#121218",
                        border: "1px solid #1e1e28",
                        borderRadius: "8px",
                      }}
                    />
                    <Line type="monotone" dataKey="requests" stroke="#9333ea" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
                  Sin volumen de solicitudes
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Nodes Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5 text-cyan-400" />
              Estado y Métricas de Nodos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nodes.length > 0 ? nodes.map((node, index) => (
                <motion.div
                  key={node.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    node.status === "online" ? "border-green-500/30 bg-green-500/5 hover:border-green-500/50" :
                    node.status === "offline" ? "border-red-500/30 bg-red-500/5" :
                    "border-orange-500/30 bg-orange-500/5"
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="mb-1">{node.name}</h4>
                      <p className="text-xs text-muted-foreground">{node.location}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {node.status === "online" && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-green-400 pulse-glow" />
                          <span className="text-xs text-green-400">En Línea</span>
                        </div>
                      )}
                      {node.status === "offline" && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-red-400" />
                          <span className="text-xs text-red-400">Fuera de Línea</span>
                        </div>
                      )}
                      {node.status === "maintenance" && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-orange-400" />
                          <span className="text-xs text-orange-400">Mantenimiento</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {node.status !== "offline" && (
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground flex items-center gap-1">
                            <Cpu className="w-3 h-3" /> CPU
                          </span>
                          <span className={node.cpu > 80 ? "text-orange-400" : "text-cyan-400"}>{node.cpu}%</span>
                        </div>
                        <Progress value={node.cpu} className={`h-1 ${node.cpu > 80 ? "[&>div]:bg-orange-500" : ""}`} />
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground flex items-center gap-1">
                            <Database className="w-3 h-3" /> Memory
                          </span>
                          <span className={node.memory > 80 ? "text-orange-400" : "text-purple-400"}>{node.memory}%</span>
                        </div>
                        <Progress value={node.memory} className={`h-1 ${node.memory > 80 ? "[&>div]:bg-orange-500" : "[&>div]:bg-purple-500"}`} />
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground flex items-center gap-1">
                            <HardDrive className="w-3 h-3" /> Disk
                          </span>
                          <span className="text-green-400">{node.disk}%</span>
                        </div>
                        <Progress value={node.disk} className="h-1 [&>div]:bg-green-500" />
                      </div>

                      <div className="flex items-center justify-between text-xs pt-2 border-t border-border">
                        <span className="text-muted-foreground">Tiempo activo: {node.uptime}</span>
                        <span className="text-cyan-400">{node.processedToday} procesadas</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )) : (
                <div className="md:col-span-2 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  No hay nodos registrados todavía.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* System Logs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400 pulse-glow" />
              Registros del Sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar font-mono text-xs">
              {systemLogs.length > 0 ? systemLogs.map((log, index) => (
                <motion.div
                  key={index}
                  className={`p-3 rounded-lg border-l-2 ${
                    log.level === "success" ? "border-green-500 bg-green-500/5" :
                    log.level === "error" ? "border-red-500 bg-red-500/5" :
                    log.level === "warning" ? "border-orange-500 bg-orange-500/5" :
                    "border-cyan-500 bg-cyan-500/5"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.05 }}
                >
                  <div className="flex items-start gap-2 mb-1">
                    <span className="text-muted-foreground">[{log.time}]</span>
                    <span className={
                      log.level === "success" ? "text-green-400" :
                      log.level === "error" ? "text-red-400" :
                      log.level === "warning" ? "text-orange-400" :
                      "text-cyan-400"
                    }>
                      {log.level.toUpperCase()}
                    </span>
                    <span className="text-purple-400">{log.service}</span>
                  </div>
                  <p className="text-gray-300 ml-20">{log.message}</p>
                </motion.div>
              )) : (
                <div className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
                  Los registros del sistema aparecerán aquí cuando exista conexión con el backend.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
