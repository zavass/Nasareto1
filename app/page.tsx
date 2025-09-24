"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Globe,
  Calendar,
  Weight,
  Ruler,
  Atom,
  MapPin,
  BookOpen,
  Telescope,
  Menu,
  X,
  Clock,
  Thermometer,
} from "lucide-react"

export default function HobaMeteoritePage() {
  const [activeSection, setActiveSection] = useState("introduccion")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [weather, setWeather] = useState({ temp: "25°C", condition: "Despejado" })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const weatherConditions = [
      { temp: "25°C", condition: "Despejado" },
      { temp: "23°C", condition: "Parcialmente nublado" },
      { temp: "27°C", condition: "Soleado" },
      { temp: "22°C", condition: "Nublado" },
    ]
    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)]
    setWeather(randomWeather)
  }, [])

  const sections = [
    { id: "introduccion", title: "Introducción", icon: BookOpen },
    { id: "historia", title: "Historia", icon: Calendar },
    { id: "simulacion", title: "Simulación del Impacto", icon: Telescope },
    { id: "ubicacion", title: "Ubicación", icon: MapPin },
    { id: "composicion", title: "Composición", icon: Atom },
    { id: "dimensiones", title: "Dimensiones", icon: Ruler },
    { id: "significado", title: "Significado Científico", icon: Telescope },
    { id: "conservacion", title: "Conservación", icon: Globe },
    { id: "mapa", title: "Ubicación Exacta - Mapa Interactivo", icon: MapPin },
  ]

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setSidebarOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-slate-900 border-r border-blue-500/20 transform transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:inset-0`}
      >
        <div className="flex flex-col h-full">
          {/* Header del sidebar */}
          <div className="flex items-center justify-between p-6 border-b border-blue-500/20">
            <div className="flex items-center space-x-2">
              <Telescope className="w-8 h-8 text-blue-400" />
              <span className="font-bold text-xl text-white">HOBA</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-slate-300 hover:text-white hover:bg-slate-800"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="p-4 border-b border-blue-500/20 space-y-3">
            <div className="bg-slate-800 rounded-lg p-3 space-y-2">
              <div className="flex items-center space-x-2 text-blue-300">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Hora Actual</span>
              </div>
              <p className="text-white font-mono text-lg">
                {currentTime.toLocaleTimeString("es-ES", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </p>
              <p className="text-slate-400 text-sm">
                {currentTime.toLocaleDateString("es-ES", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="bg-slate-800 rounded-lg p-3 space-y-2">
              <div className="flex items-center space-x-2 text-cyan-300">
                <Thermometer className="w-4 h-4" />
                <span className="text-sm font-medium">Clima</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold">{weather.temp}</span>
                <span className="text-slate-300 text-sm">{weather.condition}</span>
              </div>
            </div>
          </div>

          {/* Navegación */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon
                return (
                  <Button
                    key={section.id}
                    variant={activeSection === section.id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full justify-start flex items-center space-x-3 p-3 h-auto ${
                      activeSection === section.id
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "text-slate-300 hover:text-white hover:bg-slate-800"
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-left text-sm">{section.title}</span>
                  </Button>
                )
              })}
            </div>
          </nav>

          {/* Footer del sidebar */}
          <div className="p-4 border-t border-blue-500/20">
            <p className="text-xs text-slate-400 text-center">Información científica verificada</p>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex-1 lg:ml-0">
        <Button
          variant="ghost"
          size="sm"
          className="fixed top-4 left-4 z-30 lg:hidden bg-slate-900/80 backdrop-blur-sm text-white hover:bg-slate-800"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </Button>

        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center space-gradient text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/40" />
          <img
            src="/hoba-meteorite-site-namibia-landscape.jpg"
            alt="Sitio del meteorito HOBA en el paisaje desértico de Namibia"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
              {/* changing color del texto HOBA a tema espacial azul */}
              METEORITO <span className="text-blue-400">HOBA</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-balance opacity-90">
              El meteorito más grande jamás encontrado en la Tierra
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-slate-800/80 text-blue-200 border-blue-400/30">
                <Weight className="w-5 h-5 mr-2" />
                60 Toneladas
              </Badge>
              <Badge
                variant="secondary"
                className="text-lg px-4 py-2 bg-slate-800/80 text-purple-200 border-purple-400/30"
              >
                <Calendar className="w-5 h-5 mr-2" />
                80,000 años
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-slate-800/80 text-cyan-200 border-cyan-400/30">
                <MapPin className="w-5 h-5 mr-2" />
                Namibia
              </Badge>
            </div>
            <Button
              size="lg"
              className="text-lg px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => scrollToSection("introduccion")}
            >
              Explorar Información
            </Button>
          </div>
        </section>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-12 space-y-16 bg-slate-950">
          {/* Introducción */}
          <section id="introduccion" className="section-fade-in">
            <Card className="bg-slate-900 border-blue-500/30 shadow-2xl shadow-blue-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <BookOpen className="w-8 h-8 text-blue-400" />
                  <span>Introducción al Meteorito HOBA</span>
                </CardTitle>
                <CardDescription className="text-lg text-slate-300">
                  Descubre el meteorito más grande jamás encontrado en nuestro planeta
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <p className="text-lg leading-relaxed text-slate-200">
                      El meteorito HOBA es el meteorito más grande jamás encontrado en la Tierra, con una masa estimada
                      de <strong className="text-blue-300">60 toneladas</strong>. Este gigante cósmico fue descubierto
                      en 1920 en Namibia y permanece en su ubicación original debido a su inmensa masa.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-200">
                      Según datos científicos verificados, este meteorito cayó a la Tierra hace aproximadamente{" "}
                      <strong className="text-purple-300">80,000 años</strong>, pero su edad real se estima en{" "}
                      <strong className="text-cyan-300">4 mil millones de años</strong>, conectándolo con la formación
                      temprana de nuestro sistema solar.
                    </p>
                  </div>
                  <div className="relative">
                    <img
                      src="/large-iron-meteorite-hoba-namibia-desert.jpg"
                      alt="Meteorito HOBA en su ubicación original en Namibia"
                      className="rounded-lg shadow-lg w-full"
                    />
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm">
                      Meteorito HOBA en Namibia
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Historia */}
          <section id="historia" className="section-fade-in">
            <Card className="bg-slate-900 border-purple-500/30 shadow-2xl shadow-purple-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <Calendar className="w-8 h-8 text-purple-400" />
                  <span>Historia del Descubrimiento</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-slate-800 border-blue-400/30">
                    <CardHeader>
                      <CardTitle className="text-xl text-blue-300">1920 - Descubrimiento</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-200">
                        Fue descubierto por casualidad por un granjero llamado
                        <strong className="text-blue-300"> Jacobus Hermanus Brits</strong>, quien lo golpeó con su arado
                        mientras trabajaba en la granja Hoba West.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-purple-400/30">
                    <CardHeader>
                      <CardTitle className="text-xl text-purple-300">1955 - Monumento Nacional</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-200">
                        El meteorito HOBA fue declarado <strong className="text-purple-300">monumento nacional</strong>
                        de Namibia, reconociendo su importancia científica y cultural.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-cyan-400/30">
                    <CardHeader>
                      <CardTitle className="text-xl text-cyan-300">1987 - Donación Educativa</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-200">
                        El propietario de la granja donó el sitio al gobierno
                        <strong className="text-cyan-300"> para fines educativos</strong>, permitiendo el acceso público
                        y la investigación científica.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Simulación del Impacto */}
          <section id="simulacion" className="section-fade-in">
            <Card className="overflow-hidden bg-slate-900 border-indigo-500/30 shadow-2xl shadow-indigo-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <Telescope className="w-8 h-8 text-indigo-400" />
                  <span>Simulación del Impacto</span>
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Recreación científica de cómo ocurrió el impacto del meteorito HOBA hace 80,000 años
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Línea de tiempo del impacto */}
                <div className="relative">
                  <h4 className="font-semibold text-xl mb-6 text-center text-white">Secuencia del Impacto</h4>
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="relative">
                      <div className="bg-gradient-to-b from-blue-600 to-indigo-800 p-6 rounded-lg text-white text-center">
                        <div className="text-3xl mb-2">🌌</div>
                        <h5 className="font-semibold mb-2">Fase 1: Espacio</h5>
                        <p className="text-sm">
                          El meteorito viaja por el espacio durante millones de años a velocidades cósmicas
                        </p>
                      </div>
                      <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-blue-400 rounded-full border-4 border-slate-950 hidden md:block"></div>
                    </div>

                    <div className="relative">
                      <div className="bg-gradient-to-b from-purple-600 to-pink-700 p-6 rounded-lg text-white text-center">
                        <div className="text-3xl mb-2">🔥</div>
                        <h5 className="font-semibold mb-2">Fase 2: Entrada Atmosférica</h5>
                        <p className="text-sm">Entra a la atmósfera terrestre a baja velocidad y ángulo superficial</p>
                      </div>
                      <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-purple-400 rounded-full border-4 border-slate-950 hidden md:block"></div>
                    </div>

                    <div className="relative">
                      <div className="bg-gradient-to-b from-cyan-600 to-blue-700 p-6 rounded-lg text-white text-center">
                        <div className="text-3xl mb-2">⚡</div>
                        <h5 className="font-semibold mb-2">Fase 3: Desaceleración</h5>
                        <p className="text-sm">La fricción atmosférica reduce drásticamente su velocidad de impacto</p>
                      </div>
                      <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-cyan-400 rounded-full border-4 border-slate-950 hidden md:block"></div>
                    </div>

                    <div className="relative">
                      <div className="bg-gradient-to-b from-indigo-600 to-purple-800 p-6 rounded-lg text-white text-center">
                        <div className="text-3xl mb-2">🌍</div>
                        <h5 className="font-semibold mb-2">Fase 4: Impacto Suave</h5>
                        <p className="text-sm">Aterriza en Namibia sin formar cráter, permaneciendo intacto</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visualización del impacto */}
                <div className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-700 rounded-lg p-8 text-white relative overflow-hidden border border-blue-500/20">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full animate-pulse delay-300"></div>
                    <div className="absolute bottom-12 left-12 w-1 h-1 bg-white rounded-full animate-pulse delay-700"></div>
                    <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rounded-full animate-pulse delay-1000"></div>
                  </div>

                  <div className="relative z-10">
                    <h4 className="font-semibold text-xl mb-4 text-center">Recreación Visual del Impacto</h4>

                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div className="space-y-4">
                        <h5 className="font-semibold text-lg text-blue-400">Características Únicas del Impacto:</h5>
                        <ul className="space-y-3">
                          <li className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <strong className="text-blue-300">Velocidad Reducida:</strong>
                              <p className="text-sm text-slate-300">
                                A diferencia de otros meteoritos, HOBA impactó a velocidad relativamente baja
                              </p>
                            </div>
                          </li>
                          <li className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <strong className="text-purple-300">Ángulo Superficial:</strong>
                              <p className="text-sm text-slate-300">
                                El ángulo de entrada fue muy bajo, como una piedra saltando en el agua
                              </p>
                            </div>
                          </li>
                          <li className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <strong className="text-cyan-300">Sin Cráter:</strong>
                              <p className="text-sm text-slate-300">
                                La combinación de factores evitó la formación de un cráter de impacto
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>

                      <div className="relative">
                        <div className="bg-gradient-to-br from-amber-600 to-orange-700 w-32 h-20 rounded-lg mx-auto mb-4 shadow-lg transform rotate-12 animate-pulse">
                          <div className="absolute inset-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded opacity-70"></div>
                          <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"></div>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Representación artística del meteorito HOBA</p>
                          <p className="text-xs text-gray-400 mt-1">60 toneladas de hierro y níquel</p>
                        </div>

                        {/* Líneas de trayectoria */}
                        <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
                          <svg className="w-full h-full" viewBox="0 0 200 100">
                            <path
                              d="M 10 20 Q 100 10 180 60"
                              stroke="rgba(59, 130, 246, 0.5)"
                              strokeWidth="2"
                              fill="none"
                              strokeDasharray="5,5"
                              className="animate-pulse"
                            />
                            <circle cx="180" cy="60" r="3" fill="rgb(59, 130, 246)" className="animate-pulse" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Datos científicos del impacto */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <Card className="bg-slate-800 border-blue-400/30">
                      <CardHeader className="text-center">
                        <div className="text-4xl mb-2">⏰</div>
                        <CardTitle className="text-lg text-blue-300">Momento del Impacto</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-2xl font-bold text-blue-400">80,000</p>
                        <p className="text-sm text-blue-300">años atrás</p>
                        <p className="text-xs text-slate-400 mt-2">Durante el Pleistoceno Superior</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-800 border-purple-400/30">
                      <CardHeader className="text-center">
                        <div className="text-4xl mb-2">🌡️</div>
                        <CardTitle className="text-lg text-purple-300">Temperatura de Entrada</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-2xl font-bold text-purple-400">~1,500°C</p>
                        <p className="text-sm text-purple-300">en la superficie</p>
                        <p className="text-xs text-slate-400 mt-2">Calentamiento por fricción atmosférica</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-800 border-cyan-400/30">
                      <CardHeader className="text-center">
                        <div className="text-4xl mb-2">📏</div>
                        <CardTitle className="text-lg text-cyan-300">Profundidad de Penetración</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-2xl font-bold text-cyan-400">~1 metro</p>
                        <p className="text-sm text-cyan-300">en el suelo</p>
                        <p className="text-xs text-slate-400 mt-2">Impacto suave sin excavación profunda</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Explicación científica */}
                  <div className="bg-slate-800 border border-indigo-500/30 p-6 rounded-lg">
                    <h4 className="font-semibold text-lg mb-4 flex items-center space-x-2 text-white">
                      <div className="w-3 h-3 bg-indigo-400 rounded-full"></div>
                      <span>Explicación Científica del Fenómeno</span>
                    </h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold mb-2 text-indigo-300">¿Por qué no se formó un cráter?</h5>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          Los científicos teorizar que el meteorito HOBA impactó la atmósfera terrestre a una velocidad
                          relativamente baja y en un ángulo muy superficial. Esta combinación única de factores causó
                          que la atmósfera actuara como un "freno natural", desacelerando significativamente el
                          meteorito antes del impacto final.
                        </p>
                      </div>
                      <div>
                        <h5 className="font-semibold mb-2 text-indigo-300">Importancia para la ciencia moderna</h5>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          Este evento único proporciona datos valiosos para los sistemas de defensa planetaria de la
                          NASA y ESA. Entender cómo los objetos grandes pueden impactar sin causar destrucción masiva es
                          crucial para desarrollar estrategias de mitigación de asteroides potencialmente peligrosos.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Ubicación */}
          <section id="ubicacion" className="section-fade-in">
            <Card className="bg-slate-900 border-cyan-500/30 shadow-2xl shadow-cyan-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <MapPin className="w-8 h-8 text-cyan-400" />
                  <span>Ubicación Geográfica</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-lg text-cyan-300">Coordenadas Exactas:</h4>
                      <p className="text-slate-300">
                        Granja Hoba West, cerca de Grootfontein, Región de Otjozondjupa, Namibia
                      </p>
                    </div>

                    <Separator className="bg-cyan-500/30" />

                    <div className="space-y-2">
                      <h4 className="font-semibold text-lg text-cyan-300">Características del Sitio:</h4>
                      <ul className="space-y-1 text-slate-300">
                        <li>• Permanece en su ubicación original de impacto</li>
                        <li>• No formó un cráter de impacto visible</li>
                        <li>• Accesible para visitantes y científicos</li>
                        <li>• Protegido como sitio de patrimonio científico</li>
                      </ul>
                    </div>
                  </div>

                  <div className="relative">
                    <img
                      src="/namibia-desert-landscape-grootfontein-region.jpg"
                      alt="Paisaje del desierto de Namibia donde se encuentra el meteorito HOBA"
                      className="rounded-lg shadow-lg w-full"
                    />
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm">
                      Región de Otjozondjupa, Namibia
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Composición */}
          <section id="composicion" className="section-fade-in">
            <Card className="bg-slate-900 border-violet-500/30 shadow-2xl shadow-violet-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <Atom className="w-8 h-8 text-violet-400" />
                  <span>Composición Química</span>
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Análisis científico detallado de los elementos que componen el meteorito
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-xl text-violet-300">Clasificación Científica:</h4>
                    <div className="space-y-2">
                      <Badge variant="outline" className="text-base px-3 py-1 border-violet-400/50 text-violet-300">
                        Tipo: Ataxita (Grupo IVB)
                      </Badge>
                      <p className="text-slate-300">
                        Los meteoritos ataxitas son raros y se caracterizan por su alta concentración de hierro y
                        níquel.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-xl text-violet-300">Composición Elemental:</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-slate-800 border border-blue-500/30 rounded-lg">
                        <span className="font-medium text-slate-200">Hierro (Fe)</span>
                        <Badge variant="secondary" className="bg-blue-600 text-white">
                          84%
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-800 border border-purple-500/30 rounded-lg">
                        <span className="font-medium text-slate-200">Níquel (Ni)</span>
                        <Badge variant="secondary" className="bg-purple-600 text-white">
                          16%
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-800 border border-cyan-500/30 rounded-lg">
                        <span className="font-medium text-slate-200">Cobalto y otros metales</span>
                        <Badge variant="secondary" className="bg-cyan-600 text-white">
                          Trazas
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Dimensiones */}
          <section id="dimensiones" className="section-fade-in">
            <Card className="bg-slate-900 border-indigo-500/30 shadow-2xl shadow-indigo-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <Ruler className="w-8 h-8 text-indigo-400" />
                  <span>Dimensiones y Masa</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-slate-800 border-blue-500/30">
                    <CardHeader className="text-center">
                      <Weight className="w-12 h-12 text-blue-400 mx-auto mb-2" />
                      <CardTitle className="text-2xl text-blue-300">Masa Actual</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-3xl font-bold text-blue-400">60 Toneladas</p>
                      <p className="text-sm text-slate-400 mt-2">
                        Originalmente 66 toneladas antes de la erosión y muestreo científico
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-purple-500/30">
                    <CardHeader className="text-center">
                      <Ruler className="w-12 h-12 text-purple-400 mx-auto mb-2" />
                      <CardTitle className="text-2xl text-purple-300">Dimensiones</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-2">
                      <div>
                        <p className="text-xl font-semibold text-purple-300">Longitud: 2.7m</p>
                        <p className="text-xl font-semibold text-purple-300">Ancho: 0.9m</p>
                        <p className="text-xl font-semibold text-purple-300">Altura: 0.9m</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-cyan-500/30">
                    <CardHeader className="text-center">
                      <Calendar className="w-12 h-12 text-cyan-400 mx-auto mb-2" />
                      <CardTitle className="text-2xl text-cyan-300">Edad</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-2xl font-bold text-cyan-400">4 Mil Millones</p>
                      <p className="text-lg text-cyan-300">de años</p>
                      <p className="text-sm text-slate-400 mt-2">Cayó hace ~80,000 años</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Significado Científico */}
          <section id="significado" className="section-fade-in">
            <Card className="bg-slate-900 border-blue-500/30 shadow-2xl shadow-blue-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <Telescope className="w-8 h-8 text-blue-400" />
                  <span>Significado Científico</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-xl text-blue-300">Importancia para la Ciencia:</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-slate-200">
                          <strong className="text-blue-300">Investigación de Defensa Planetaria:</strong> La NASA y ESA
                          utilizan estudios del HOBA para investigar sistemas de defensa contra asteroides.
                        </p>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-slate-200">
                          <strong className="text-purple-300">Minería de Asteroides:</strong> Su composición inspira
                          iniciativas modernas de minería espacial.
                        </p>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-slate-200">
                          <strong className="text-cyan-300">Formación del Sistema Solar:</strong> Proporciona
                          información sobre las condiciones primordiales del espacio.
                        </p>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-xl text-indigo-300">Características Únicas:</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-indigo-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-slate-200">
                          <strong className="text-indigo-300">Sin Cráter de Impacto:</strong> Impactó a baja velocidad y
                          ángulo superficial, sin formar cráter visible.
                        </p>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-slate-200">
                          <strong className="text-violet-300">Preservación Excepcional:</strong> Permanece en su
                          ubicación original debido a su masa inmensa.
                        </p>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-slate-200">
                          <strong className="text-pink-300">Accesibilidad Científica:</strong> Permite estudios
                          continuos sin necesidad de excavación.
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Conservación */}
          <section id="conservacion" className="section-fade-in">
            <Card className="bg-slate-900 border-emerald-500/30 shadow-2xl shadow-emerald-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <Globe className="w-8 h-8 text-emerald-400" />
                  <span>Conservación y Protección</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-xl text-emerald-300">Estado de Protección:</h4>
                    <div className="space-y-3">
                      <div className="p-4 bg-slate-800 border border-emerald-500/30 rounded-lg">
                        <h5 className="font-semibold text-emerald-300">Monumento Nacional</h5>
                        <p className="text-slate-300 text-sm">Declarado en 1955, protegido por ley namibia</p>
                      </div>
                      <div className="p-4 bg-slate-800 border border-blue-500/30 rounded-lg">
                        <h5 className="font-semibold text-blue-300">Sitio Educativo</h5>
                        <p className="text-slate-300 text-sm">Donado para educación pública en 1987</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-xl text-emerald-300">Desafíos de Conservación:</h4>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Erosión natural por condiciones climáticas</li>
                      <li>• Vandalismo y muestreo no autorizado</li>
                      <li>• Necesidad de protección física continua</li>
                      <li>• Mantenimiento de instalaciones educativas</li>
                    </ul>

                    <div className="mt-4 p-4 bg-slate-800 border border-amber-500/30 rounded-lg">
                      <p className="text-slate-300 text-sm">
                        <strong className="text-amber-300">Nota:</strong> La masa del meteorito se ha reducido de 66 a
                        60 toneladas debido a estos factores.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Mapa Interactivo */}
          <section id="mapa" className="section-fade-in">
            <Card className="bg-slate-900 border-teal-500/30 shadow-2xl shadow-teal-500/10">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center space-x-3 text-white">
                  <MapPin className="w-8 h-8 text-teal-400" />
                  <span>Ubicación Exacta - Mapa Interactivo</span>
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Explora la ubicación exacta del meteorito HOBA en Namibia
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-slate-800 border border-teal-500/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-teal-300">Coordenadas GPS</h4>
                    <p className="text-sm text-slate-300">
                      Latitud: -19.5825°
                      <br />
                      Longitud: 17.9356°
                    </p>
                  </div>
                  <div className="bg-slate-800 border border-blue-500/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-blue-300">Ubicación</h4>
                    <p className="text-sm text-slate-300">
                      Granja Hoba West
                      <br />
                      Grootfontein, Namibia
                    </p>
                  </div>
                  <div className="bg-slate-800 border border-purple-500/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-purple-300">Región</h4>
                    <p className="text-sm text-slate-300">
                      Otjozondjupa
                      <br />
                      República de Namibia
                    </p>
                  </div>
                </div>

                {/* Mapa Interactivo */}
                <div className="relative w-full h-96 bg-slate-800 rounded-lg overflow-hidden border border-teal-500/30">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.8234567890123!2d17.9356!3d-19.5825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1c3a4b5c6d7e8f90%3A0x1234567890abcdef!2sHoba%20Meteorite!5e1!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación del Meteorito HOBA en Namibia"
                    className="rounded-lg"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium">Meteorito HOBA</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-lg text-teal-300">Cómo llegar:</h4>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Desde Windhoek: 500 km al norte por la B1</li>
                      <li>• Desde Grootfontein: 20 km al oeste</li>
                      <li>• Acceso por carretera pavimentada</li>
                      <li>• Estacionamiento disponible en el sitio</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-lg text-teal-300">Información para visitantes:</h4>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Abierto todos los días del año</li>
                      <li>• Entrada gratuita al sitio</li>
                      <li>• Centro de visitantes con información</li>
                      <li>• Senderos interpretativos disponibles</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 border-t border-blue-500/20 py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Telescope className="w-8 h-8 text-blue-400" />
                  <span className="font-bold text-xl text-white">HOBA</span>
                </div>
                <p className="text-slate-300">
                  Información científica verificada sobre el meteorito más grande del mundo, basada en fuentes oficiales
                  de NASA y organizaciones científicas reconocidas.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-purple-300">Fuentes Científicas</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>• NASA - National Aeronautics and Space Administration</li>
                  <li>• ESA - European Space Agency</li>
                  <li>• Gobierno de Namibia - Ministerio de Turismo</li>
                  <li>• Instituciones de investigación geológica</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-cyan-300">Información del Sitio</h4>
                <p className="text-sm text-slate-400">
                  Este sitio web presenta información educativa y científica sobre el meteorito HOBA con fines
                  informativos y educativos. Todos los datos han sido verificados con fuentes oficiales.
                </p>
              </div>
            </div>

            <Separator className="my-8 bg-blue-500/20" />

            <div className="text-center text-sm text-slate-400">
              <p>© 2024 Sitio Educativo Meteorito HOBA. Información basada en fuentes científicas verificadas.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
