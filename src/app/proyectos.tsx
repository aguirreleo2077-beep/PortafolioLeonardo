import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Categoria =
  | 'Todos'
  | 'Fondos Música'
  | 'Antes y Después'
  | 'Fondos PC'
  | 'Fotografía'
  | 'Afiches';

interface ProyectoItem {
  id: string;
  titulo: string;
  categoria: Exclude<Categoria, 'Todos'>;
  descripcion: string;
  herramientas: string;
  imagen: ImageSourcePropType;
  imagenAntes?: ImageSourcePropType; // Solo para la sección Antes y Después
}

const CATEGORIAS: Categoria[] = [
  'Todos',
  'Fondos Música',
  'Antes y Después',
  'Fondos PC',
  'Fotografía',
  'Afiches',
];

const PROYECTOS_DATA: ProyectoItem[] = [
  {
    id: '1',
    titulo: 'Cover Art & Visualizador Atmosférico',
    categoria: 'Fondos Música',
    descripcion: 'Arte visual de alto contraste diseñado para portadas de canciones y loops de audio.',
    herramientas: 'Photoshop • Iluminación Neón',
    imagen: require('../../assets/musical/cover1.jpg'),
  },
  {
    id: '2',
    titulo: 'Restauración Cromática y Nitidez HD',
    categoria: 'Antes y Después',
    descripcion: 'Corrección de color, balance de blancos y aumento de resolución en fotografía.',
    herramientas: 'Color Grading • Upscale 4K',
    imagen: require('../../assets/restauracion/atardecer.jpg'),
  },
  {
    id: '3',
    titulo: 'Wallpaper Minimalista Dark 4K',
    categoria: 'Fondos PC',
    descripcion: 'Fondo de escritorio en resolución panorámica pensado para setups oscuros.',
    herramientas: '3840x2160 • Render Digital',
    imagen: require('../../assets/wallpaper/wallpaper.jpg'),
  },
  {
    id: '4',
    titulo: 'Captura Urbana Nocturna',
    categoria: 'Fotografía',
    descripcion: 'Composición fotográfica con enfoque en luces urbanas y profundidad de campo.',
    herramientas: 'Edición RAW • Lightroom',
    imagen: require('../../assets/fotografia/atardecer2.jpg'),
  },
  {
    id: '5',
    titulo: 'Afiche Promocional de Evento',
    categoria: 'Afiches',
    descripcion: 'Pieza publicitaria con jerarquía tipográfica moderna y alto impacto visual.',
    herramientas: 'Illustrator • Diseño Publicitario',
    imagen: require('../../assets/aficheemp/afiche.jpg'),
  },
];


export default function ProyectosScreen() {
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria>('Todos');
  const [verAntesIds, setVerAntesIds] = useState<{ [key: string]: boolean }>({});

  const toggleAntesDespues = (id: string) => {
    setVerAntesIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const proyectosFiltrados =
    categoriaActiva === 'Todos'
      ? PROYECTOS_DATA
      : PROYECTOS_DATA.filter((item) => item.categoria === categoriaActiva);

  return (
    <View style={styles.contenedor}>
      <StatusBar barStyle="light-content" />

      {/* BARRA DE CATEGORÍAS DESLIZABLE */}
      <View style={styles.barraFiltros}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollFiltros}
        >
          {CATEGORIAS.map((cat) => {
            const activa = categoriaActiva === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chipFiltro, activa && styles.chipFiltroActivo]}
                onPress={() => setCategoriaActiva(cat)}
              >
                <Text style={[styles.textoFiltro, activa && styles.textoFiltroActivo]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* LISTA DE PROYECTOS */}
      <ScrollView contentContainerStyle={styles.listaProyectos} showsVerticalScrollIndicator={false}>
        {proyectosFiltrados.map((item) => {
          const esComparativa = item.categoria === 'Antes y Después' && item.imagenAntes;
          const mostrandoAntes = !!verAntesIds[item.id];

          return (
            <View key={item.id} style={styles.tarjeta}>
              {/* IMAGEN DEL PROYECTO */}
              <View style={styles.contenedorImagen}>
                <Image
                  source={mostrandoAntes && item.imagenAntes ? item.imagenAntes : item.imagen}
                  style={styles.imagen}
                />

                {/* ETIQUETA DE CATEGORÍA */}
                <View style={styles.badgeCategoria}>
                  <Text style={styles.textoBadge}>{item.categoria}</Text>
                </View>

                {/* BOTÓN INTERACTIVO SOLO PARA ANTES Y DESPUÉS */}
                {esComparativa && (
                  <TouchableOpacity
                    style={[
                      styles.botonComparar,
                      mostrandoAntes ? styles.botonAntes : styles.botonDespues,
                    ]}
                    onPress={() => toggleAntesDespues(item.id)}
                  >
                    <Ionicons name="swap-horizontal" size={16} color="#FFFFFF" />
                    <Text style={styles.textoComparar}>
                      {mostrandoAntes ? 'Viendo: ANTES (Toca para mejorar)' : 'Viendo: DESPUÉS (Ver original)'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* INFORMACIÓN DE LA TARJETA */}
              <View style={styles.contenidoTarjeta}>
                <Text style={styles.titulo}>{item.titulo}</Text>
                <Text style={styles.descripcion}>{item.descripcion}</Text>

                <View style={styles.footerTarjeta}>
                  <View style={styles.tagHerramienta}>
                    <Ionicons name="color-wand-outline" size={14} color="#818CF8" />
                    <Text style={styles.textoHerramienta}>{item.herramientas}</Text>
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  barraFiltros: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  scrollFiltros: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chipFiltro: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  chipFiltroActivo: {
    backgroundColor: '#4F46E5',
    borderColor: '#6366F1',
  },
  textoFiltro: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
  textoFiltroActivo: {
    color: '#FFFFFF',
  },
  listaProyectos: {
    padding: 16,
    gap: 18,
    paddingBottom: 40,
  },
  tarjeta: {
    backgroundColor: '#111827',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  contenedorImagen: {
    width: '100%',
    height: 210,
    position: 'relative',
    backgroundColor: '#0F172A',
  },
  imagen: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badgeCategoria: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(11, 15, 25, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  textoBadge: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '700',
  },
  botonComparar: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 9,
    borderRadius: 14,
  },
  botonDespues: {
    backgroundColor: 'rgba(79, 70, 229, 0.92)',
  },
  botonAntes: {
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderWidth: 1,
    borderColor: '#475569',
  },
  textoComparar: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  contenidoTarjeta: {
    padding: 18,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  descripcion: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 6,
    lineHeight: 19,
  },
  footerTarjeta: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagHerramienta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#1E1B4B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  textoHerramienta: {
    color: '#C7D2FE',
    fontSize: 12,
    fontWeight: '500',
  },
});
