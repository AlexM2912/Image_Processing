import { motion } from "motion/react";
import {
  Activity,
  Image,
  Server,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Cpu,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const statsData = [
  { label: "Imágenes Procesadas", value: "0", change: "--", icon: Image, color: "cyan" },
  { label: "Nodos Activos", value: "0", change: "--", icon: Server, color: "purple" },
  { label: "Tasa de Éxito", value: "--", change: "--", icon: CheckCircle2, color: "green" },
  { label: "Tiempo Promedio", value: "--", change: "--", icon: Clock, color: "blue" },
];

const processingData: { time: string; images: number }[] = [];

const nodeStatusData: { name: string; value: number; color: string }[] = [];

const recentActivity: { id: number; action: string; status: "success" | "info" | "processing" | "warning"; time: string }[] = [];

const nodes: { id: string; status: "active" | "idle" | "error"; load: number; location: string }[] = [];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2 text-cyan-400 glow-text-cyan">Panel de Control</h1>
        <p className="text-muted-foreground">Monitorea tu sistema distribuido de procesamiento de imágenes</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card border-border hover:border-cyan-500/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <h3 className="text-2xl text-foreground mb-1">{stat.value}</h3>
                      <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-cyan-400'}`}>
                        {stat.change}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg ${
                      stat.color === 'cyan' ? 'bg-cyan-500/10' :
                      stat.color === 'purple' ? 'bg-purple-500/10' :
                      stat.color === 'green' ? 'bg-green-500/10' :
                      'bg-blue-500/10'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        stat.color === 'cyan' ? 'text-cyan-400' :
                        stat.color === 'purple' ? 'text-purple-400' :
                        stat.color === 'green' ? 'text-green-400' :
                        'text-blue-400'
                      }`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Processing Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Actividad de Procesamiento (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {processingData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={processingData}>
                    <defs>
                      <linearGradient id="colorImages" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="images"
                      stroke="#00d4ff"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorImages)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
                  Sin datos de procesamiento
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Node Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="w-5 h-5 text-purple-400" />
                Distribución de Nodos
              </CardTitle>
            </CardHeader>
            <CardContent>
              {nodeStatusData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={nodeStatusData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Bar dataKey="value" fill="#00d4ff" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
                  Sin datos de nodos
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Nodes Grid and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Nodes */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                Estado de Nodos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {nodes.length > 0 ? nodes.map((node, index) => (
                  <motion.div
                    key={node.id}
                    className={`p-4 rounded-lg border ${
                      node.status === 'active' ? 'bg-cyan-500/5 border-cyan-500/30' :
                      node.status === 'error' ? 'bg-red-500/5 border-red-500/30' :
                      'bg-muted border-border'
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-sm text-foreground mb-1">{node.id}</h4>
                        <p className="text-xs text-muted-foreground">{node.location}</p>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        node.status === 'active' ? 'bg-cyan-400 pulse-glow' :
                        node.status === 'error' ? 'bg-red-400' :
                        'bg-gray-400'
                      }`} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Carga</span>
                        <span className={
                          node.load > 80 ? 'text-orange-400' :
                          node.load > 50 ? 'text-cyan-400' :
                          'text-muted-foreground'
                        }>{node.load}%</span>
                      </div>
                      <div className="h-1 bg-background rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            node.load > 80 ? 'bg-orange-500' :
                            node.load > 50 ? 'bg-cyan-500' :
                            'bg-gray-500'
                          }`}
                          style={{ width: `${node.load}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )) : (
                  <div className="md:col-span-2 rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
                    No hay nodos disponibles para mostrar.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                Actividad Reciente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.length > 0 ? recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    className="flex items-start gap-3 pb-3 border-b border-border last:border-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                  >
                    <div className={`p-1 rounded-full ${
                      activity.status === 'success' ? 'bg-green-500/20' :
                      activity.status === 'processing' ? 'bg-cyan-500/20' :
                      activity.status === 'warning' ? 'bg-orange-500/20' :
                      'bg-purple-500/20'
                    }`}>
                      {activity.status === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : activity.status === 'warning' ? (
                        <AlertCircle className="w-4 h-4 text-orange-400" />
                      ) : (
                        <Activity className="w-4 h-4 text-cyan-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </motion.div>
                )) : (
                  <div className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
                    La actividad reciente aparecerá aquí cuando el backend envíe eventos.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
