import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Upload,
  X,
  Image as ImageIcon,
  Settings,
  Play,
  ChevronDown,
  Check,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Slider } from "../ui/slider";

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  transformations: string[];
  settings: {
    grayscale: boolean;
    resize: { enabled: boolean; width: number; height: number };
    crop: { enabled: boolean; x: number; y: number; width: number; height: number };
    rotate: { enabled: boolean; degrees: number };
    flip: { enabled: boolean; horizontal: boolean; vertical: boolean };
    blur: { enabled: boolean; radius: number };
    sharpen: { enabled: boolean; amount: number };
    brightness: { enabled: boolean; value: number };
    contrast: { enabled: boolean; value: number };
    watermark: { enabled: boolean; text: string };
    format: string;
  };
}

const transformOptions = [
  { id: "grayscale", label: "Escala de Grises", icon: "🎨" },
  { id: "resize", label: "Redimensionar", icon: "📐" },
  { id: "crop", label: "Recortar", icon: "✂️" },
  { id: "rotate", label: "Rotar", icon: "🔄" },
  { id: "flip", label: "Reflejar", icon: "↔️" },
  { id: "blur", label: "Desenfocar", icon: "🌫️" },
  { id: "sharpen", label: "Enfocar", icon: "🔪" },
  { id: "brightness", label: "Brillo", icon: "☀️" },
  { id: "contrast", label: "Contraste", icon: "🎭" },
  { id: "watermark", label: "Marca de Agua", icon: "©️" },
];

export function UploadPage() {
  const navigate = useNavigate();
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = (files: File[]) => {
    const newImages = files.map((file) => ({
      id: Math.random().toString(36).substring(7),
      file,
      preview: URL.createObjectURL(file),
      transformations: [],
      settings: {
        grayscale: false,
        resize: { enabled: false, width: 1920, height: 1080 },
        crop: { enabled: false, x: 0, y: 0, width: 100, height: 100 },
        rotate: { enabled: false, degrees: 0 },
        flip: { enabled: false, horizontal: false, vertical: false },
        blur: { enabled: false, radius: 5 },
        sharpen: { enabled: false, amount: 50 },
        brightness: { enabled: false, value: 100 },
        contrast: { enabled: false, value: 100 },
        watermark: { enabled: false, text: "" },
        format: "jpg",
      },
    }));
    setImages([...images, ...newImages]);
  };

  const removeImage = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
    if (selectedImage === id) setSelectedImage(null);
  };

  const toggleTransformation = (imageId: string, transformation: string) => {
    setImages(images.map(img => {
      if (img.id === imageId) {
        const hasTransform = img.transformations.includes(transformation);
        return {
          ...img,
          transformations: hasTransform
            ? img.transformations.filter(t => t !== transformation)
            : [...img.transformations, transformation],
        };
      }
      return img;
    }));
  };

  const startProcessing = () => {
    if (images.length === 0) return;
    const batchId = Math.random().toString(36).substring(7);
    navigate(`/app/processing/${batchId}`);
  };

  const selectedImageData = images.find(img => img.id === selectedImage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2 text-cyan-400 glow-text-cyan">Subir Imágenes</h1>
          <p className="text-muted-foreground">Sube y configura transformaciones de imágenes</p>
        </div>
        <Button
          onClick={startProcessing}
          disabled={images.length === 0}
          className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-foreground glow-cyan"
        >
          <Play className="w-5 h-5 mr-2" />
          Iniciar Procesamiento ({images.length})
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Drag & Drop Zone */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                  dragActive
                    ? "border-cyan-500 bg-cyan-500/10 glow-cyan"
                    : "border-border hover:border-cyan-500/50"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <motion.div
                  animate={dragActive ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Upload className="w-16 h-16 mx-auto mb-4 text-cyan-400" />
                  <h3 className="text-xl mb-2">Arrastra imágenes aquí</h3>
                  <p className="text-muted-foreground mb-4">o haz clic para seleccionar</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileInput}
                    className="hidden"
                    id="file-input"
                  />
                  <label htmlFor="file-input">
                    <Button
                      type="button"
                      onClick={() => document.getElementById("file-input")?.click()}
                      className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/50"
                    >
                      Elegir Archivos
                    </Button>
                  </label>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Uploaded Images Grid */}
          {images.length > 0 && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-cyan-400" />
                  Imágenes Subidas ({images.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {images.map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className={`relative group rounded-lg overflow-hidden border-2 cursor-pointer ${
                        selectedImage === image.id
                          ? "border-cyan-500 glow-cyan"
                          : "border-border hover:border-cyan-500/50"
                      }`}
                      onClick={() => setSelectedImage(image.id)}
                    >
                      <div className="aspect-square">
                        <img
                          src={image.preview}
                          alt={image.file.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <p className="text-xs truncate text-foreground">{image.file.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {image.transformations.length} transformaciones
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImage(image.id);
                        }}
                        className="absolute top-2 right-2 p-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4 text-foreground" />
                      </button>
                      {image.transformations.length > 0 && (
                        <div className="absolute top-2 left-2 px-2 py-1 bg-cyan-500 rounded-full text-xs">
                          {image.transformations.length}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Transformation Panel */}
        <div className="lg:col-span-1">
          <Card className="bg-card border-border sticky top-20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-purple-400" />
                Transformaciones
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedImageData ? (
                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground mb-4">
                    Configurando: <span className="text-foreground">{selectedImageData.file.name}</span>
                  </div>

                  <div className="space-y-2 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
                    {transformOptions.map((option) => (
                      <motion.div
                        key={option.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          selectedImageData.transformations.includes(option.id)
                            ? "border-purple-500/50 bg-purple-500/10"
                            : "border-border hover:border-purple-500/30"
                        }`}
                        onClick={() => toggleTransformation(selectedImageData.id, option.id)}
                        whileHover={{ x: 4 }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{option.icon}</span>
                            <span className="text-sm">{option.label}</span>
                          </div>
                          {selectedImageData.transformations.includes(option.id) && (
                            <Check className="w-4 h-4 text-purple-400" />
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border">
                    <label className="block text-sm text-muted-foreground mb-2">Formato de Salida</label>
                    <select className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:border-purple-500 focus:outline-none">
                      <option value="jpg">JPEG</option>
                      <option value="png">PNG</option>
                      <option value="webp">WebP</option>
                      <option value="tiff">TIFF</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Selecciona una imagen para configurar transformaciones</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}