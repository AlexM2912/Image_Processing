import { useState } from "react";
import { useParams } from "react-router";
import { motion } from "motion/react";
import {
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  Image as ImageIcon,
  FileArchive,
  Grid3x3,
  List,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";

interface ProcessedImage {
  id: string;
  original: string;
  processed: string;
  name: string;
  status: "success" | "error";
  size: string;
  transformations: string[];
}

const mockResults: ProcessedImage[] = [];

export function ResultsPage() {
  const { batchId } = useParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [previewImage, setPreviewImage] = useState<ProcessedImage | null>(null);

  const toggleImageSelection = (id: string) => {
    setSelectedImages((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedImages(mockResults.map((img) => img.id));
  };

  const deselectAll = () => {
    setSelectedImages([]);
  };

  const successCount = mockResults.filter((img) => img.status === "success").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2 text-cyan-400 glow-text-cyan">Resultados del Lote #{batchId}</h1>
          <p className="text-muted-foreground">
            {mockResults.length > 0
              ? `${successCount} de ${mockResults.length} imágenes procesadas exitosamente`
              : "No hay resultados disponibles todavía"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setViewMode("grid")}
            className={viewMode === "grid" ? "bg-cyan-500/20 text-cyan-400" : "bg-[#1e1e28] text-muted-foreground"}
          >
            <Grid3x3 className="w-5 h-5" />
          </Button>
          <Button
            onClick={() => setViewMode("list")}
            className={viewMode === "list" ? "bg-cyan-500/20 text-cyan-400" : "bg-[#1e1e28] text-muted-foreground"}
          >
            <List className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total de Imágenes", value: mockResults.length, icon: ImageIcon, color: "blue" },
          { label: "Exitosas", value: successCount, icon: CheckCircle2, color: "green" },
          { label: "Fallidas", value: mockResults.length - successCount, icon: XCircle, color: "red" },
          { label: "Tamaño Total", value: "17.3 MB", icon: FileArchive, color: "purple" },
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
                        stat.color === "red" ? "text-red-400" :
                        stat.color === "purple" ? "text-purple-400" :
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

      {/* Actions */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                onClick={selectedImages.length === mockResults.length ? deselectAll : selectAll}
                className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/50"
              >
                {selectedImages.length === mockResults.length && mockResults.length > 0 ? "Deseleccionar Todas" : "Seleccionar Todas"}
              </Button>
              {selectedImages.length > 0 && (
                <span className="text-sm text-muted-foreground">
                  {selectedImages.length} seleccionadas
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                disabled={selectedImages.length === 0}
                className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border border-purple-500/50 disabled:opacity-50"
              >
                <Download className="w-5 h-5 mr-2" />
                Descargar Seleccionadas
              </Button>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-foreground glow-cyan">
                <FileArchive className="w-5 h-5 mr-2" />
                Descargar Todo (ZIP)
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Grid/List */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-cyan-400" />
            Imágenes Procesadas
          </CardTitle>
        </CardHeader>
        <CardContent>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockResults.length > 0 ? mockResults.map((image, index) => (
                <motion.div
                  key={image.id}
                  className={`rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${
                    selectedImages.includes(image.id)
                      ? "border-cyan-500 glow-cyan"
                      : "border-border hover:border-cyan-500/50"
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setPreviewImage(image)}
                >
                  <div className="aspect-square relative">
                    <img
                      src={image.processed}
                      alt={image.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleImageSelection(image.id);
                        }}
                        className="w-6 h-6 rounded bg-black/50 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:bg-black/70"
                      >
                        <Checkbox
                          checked={selectedImages.includes(image.id)}
                          className="pointer-events-none"
                        />
                      </div>
                    </div>
                    <div className="absolute top-2 right-2">
                      {image.status === "success" ? (
                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-400" />
                      )}
                    </div>
                  </div>
                  <div className="p-4 bg-background">
                    <h4 className="mb-1 truncate">{image.name}</h4>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{image.size}</span>
                      <span>{image.transformations.length} transformaciones</span>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="lg:col-span-3 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  Los resultados procesados aparecerán aquí cuando el backend entregue imágenes.
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {mockResults.length > 0 ? mockResults.map((image, index) => (
                <motion.div
                  key={image.id}
                  className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedImages.includes(image.id)
                      ? "border-cyan-500 bg-cyan-500/5"
                      : "border-border hover:border-cyan-500/50"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => toggleImageSelection(image.id)}
                >
                  <Checkbox checked={selectedImages.includes(image.id)} />
                  <img
                    src={image.processed}
                    alt={image.name}
                    className="w-16 h-16 rounded object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="mb-1">{image.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {image.transformations.join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{image.size}</p>
                    {image.status === "success" ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400 ml-auto mt-1" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 ml-auto mt-1" />
                    )}
                  </div>
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewImage(image);
                    }}
                    className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-400"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </motion.div>
              )) : (
                <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  Los resultados procesados aparecerán aquí cuando el backend entregue imágenes.
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview Modal */}
      {previewImage && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setPreviewImage(null)}
        >
          <motion.div
            className="bg-card border border-border rounded-2xl max-w-4xl w-full overflow-hidden"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-xl mb-1">{previewImage.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {previewImage.transformations.join(", ")}
                </p>
              </div>
              <Button
                onClick={() => setPreviewImage(null)}
                className="bg-red-500/20 hover:bg-red-500/30 text-red-400"
              >
                Cerrar
              </Button>
            </div>
            <div className="p-6">
              <img
                src={previewImage.processed}
                alt={previewImage.name}
                className="w-full rounded-lg"
              />
            </div>
            <div className="p-6 border-t border-border flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Tamaño: {previewImage.size}
              </div>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-foreground">
                <Download className="w-5 h-5 mr-2" />
                Descargar
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
