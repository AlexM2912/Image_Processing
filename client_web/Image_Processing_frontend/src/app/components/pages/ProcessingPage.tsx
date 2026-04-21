import { useState } from "react";
import { useParams } from "react-router";
import { motion } from "motion/react";
import {
  Loader2,
  CheckCircle2,
  XCircle,
  Server,
  Clock,
  Activity,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";

interface ProcessingImage {
  id: string;
  name: string;
  status: "pending" | "processing" | "completed" | "error";
  progress: number;
  node: string;
  startTime?: string;
  endTime?: string;
}

const mockImages: ProcessingImage[] = [];

const logs: { time: string; level: "info" | "success" | "warning"; message: string }[] = [];

export function ProcessingPage() {
  const { batchId } = useParams();
  const [images] = useState<ProcessingImage[]>(mockImages);
  const [liveLog] = useState(logs);
  const batchProgress = 0;

  const completedCount = images.filter((img) => img.status === "completed").length;
  const errorCount = images.filter((img) => img.status === "error").length;
  const processingCount = images.filter((img) => img.status === "processing").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2 text-cyan-400 glow-text-cyan">Procesando Lote #{batchId}</h1>
        <p className="text-muted-foreground">Estado de procesamiento y registros en tiempo real</p>
      </div>

      {/* Overall Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="bg-card border-border border-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl mb-1">Progreso del Lote</h3>
                <p className="text-sm text-muted-foreground">
                  {completedCount} completadas, {processingCount} procesando, {errorCount} errores
                </p>
              </div>
              <div className="text-3xl text-cyan-400">{Math.round(batchProgress)}%</div>
            </div>
            <Progress value={batchProgress} className="h-3" />
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total de Imágenes", value: images.length, icon: Activity, color: "blue" },
          { label: "Completadas", value: completedCount, icon: CheckCircle2, color: "green" },
          { label: "Procesando", value: processingCount, icon: Loader2, color: "cyan" },
          { label: "Errores", value: errorCount, icon: XCircle, color: "red" },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <h3 className="text-2xl mt-1">{stat.value}</h3>
                    </div>
                    <Icon
                      className={`w-8 h-8 ${
                        stat.color === "green" ? "text-green-400" :
                        stat.color === "cyan" ? "text-cyan-400 animate-spin" :
                        stat.color === "red" ? "text-red-400" :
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

      {/* Processing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Images List */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Estado de Procesamiento de Imágenes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
                {images.length > 0 ? images.map((image, index) => (
                  <motion.div
                    key={image.id}
                    className={`p-4 rounded-lg border ${
                      image.status === "completed" ? "border-green-500/30 bg-green-500/5" :
                      image.status === "error" ? "border-red-500/30 bg-red-500/5" :
                      image.status === "processing" ? "border-cyan-500/30 bg-cyan-500/5" :
                      "border-border"
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="mb-1">{image.name}</h4>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Server className="w-3 h-3" />
                            {image.node}
                          </span>
                          {image.startTime && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {image.startTime}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {image.status === "processing" && (
                          <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
                        )}
                        {image.status === "completed" && (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        )}
                        {image.status === "error" && (
                          <XCircle className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                    </div>
                    {image.status !== "pending" && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Progreso</span>
                          <span className={
                            image.status === "completed" ? "text-green-400" :
                            image.status === "error" ? "text-red-400" :
                            "text-cyan-400"
                          }>
                            {Math.round(image.progress)}%
                          </span>
                        </div>
                        <Progress
                          value={image.progress}
                          className={`h-2 ${
                            image.status === "error" ? "[&>div]:bg-red-500" :
                            image.status === "completed" ? "[&>div]:bg-green-500" :
                            "[&>div]:bg-cyan-500"
                          }`}
                        />
                      </div>
                    )}
                  </motion.div>
                )) : (
                  <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    No hay imágenes en procesamiento todavía.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Logs */}
        <div className="lg:col-span-1">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-400 pulse-glow" />
                Registros en Vivo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[600px] overflow-y-auto custom-scrollbar pr-2 font-mono text-xs">
                {liveLog.length > 0 ? liveLog.map((log, index) => (
                  <motion.div
                    key={`${log.time}-${index}`}
                    className={`p-2 rounded border-l-2 ${
                      log.level === "success" ? "border-green-500 bg-green-500/5" :
                      log.level === "warning" ? "border-orange-500 bg-orange-500/5" :
                      "border-cyan-500 bg-cyan-500/5"
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-muted-foreground">[{log.time}]</span>
                      <span className={
                        log.level === "success" ? "text-green-400" :
                        log.level === "warning" ? "text-orange-400" :
                        "text-cyan-400"
                      }>
                        {log.level.toUpperCase()}:
                      </span>
                    </div>
                    <p className="text-gray-300 mt-1">{log.message}</p>
                  </motion.div>
                )) : (
                  <div className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
                    Los registros en vivo aparecerán aquí cuando el backend inicie el procesamiento.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
