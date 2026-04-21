import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  History,
  Calendar,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Download,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface Batch {
  id: string;
  name: string;
  date: string;
  images: number;
  status: "completed" | "processing" | "failed";
  duration: string;
  successRate: number;
}

const mockBatches: Batch[] = [];

export function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredBatches = mockBatches.filter((batch) => {
    const matchesSearch = batch.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2 text-cyan-400 glow-text-cyan">Historial de Procesamiento</h1>
        <p className="text-muted-foreground">Visualiza y gestiona tus lotes de procesamiento</p>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar lotes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:border-cyan-500 focus:outline-none"
              >
                <option value="all">Todos los Estados</option>
                <option value="completed">Completados</option>
                <option value="processing">Procesando</option>
                <option value="failed">Fallidos</option>
              </select>
              <Button className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/50">
                <Filter className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total de Lotes", value: mockBatches.length, icon: History, color: "cyan" },
          { label: "Completados", value: mockBatches.filter(b => b.status === "completed").length, icon: CheckCircle2, color: "green" },
          { label: "Fallidos", value: mockBatches.filter(b => b.status === "failed").length, icon: XCircle, color: "red" },
          { label: "Total de Imágenes", value: mockBatches.reduce((sum, b) => sum + b.images, 0), icon: Clock, color: "purple" },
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
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <h3 className="text-2xl mt-1">{stat.value}</h3>
                    </div>
                    <Icon
                      className={`w-8 h-8 ${
                        stat.color === "green" ? "text-green-400" :
                        stat.color === "cyan" ? "text-cyan-400" :
                        stat.color === "red" ? "text-red-400" :
                        "text-purple-400"
                      }`}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Batches Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5 text-cyan-400" />
            Historial de Lotes ({filteredBatches.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredBatches.length > 0 ? filteredBatches.map((batch, index) => (
              <motion.div
                key={batch.id}
                className="p-4 rounded-lg border border-border hover:border-cyan-500/50 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg">{batch.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        batch.status === "completed" ? "bg-green-500/20 text-green-400" :
                        batch.status === "failed" ? "bg-red-500/20 text-red-400" :
                        "bg-cyan-500/20 text-cyan-400"
                      }`}>
                        {batch.status === "completed" ? "Completado" : batch.status === "failed" ? "Fallido" : "Procesando"}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {batch.date}
                      </span>
                      <span>{batch.images} imágenes</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {batch.duration}
                      </span>
                      <span className={
                        batch.successRate === 100 ? "text-green-400" :
                        batch.successRate > 90 ? "text-cyan-400" :
                        "text-orange-400"
                      }>
                        {batch.successRate}% éxito
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/app/results/${batch.id}`}>
                      <Button
                        size="sm"
                        className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/50"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Ver
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border border-purple-500/50"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Descargar
                    </Button>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                No hay lotes disponibles todavía.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
