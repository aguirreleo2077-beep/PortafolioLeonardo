import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Dimensions,
    Image,
    ImageSourcePropType,
    Modal,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type FiltroGaleria = 'Todas' | 'Personal' | 'Paisajes' | 'Editadas' | 'Sin Editar';

interface FotoItem {
  id: string;
  titulo: string;
  tema: 'Personal' | 'Paisajes';
  editada: boolean;
  detalles: string;
  imagen: ImageSourcePropType;
}

const FILTROS: FiltroGaleria[] = ['Todas', 'Personal', 'Paisajes', 'Editadas', 'Sin Editar'];

const GALERIA_DATA: FotoItem[] = [
  {
    id: '1',
    titulo: 'Retrato Urbano Nocturno',
    tema: 'Personal',
    editada: true,
    detalles: 'Color grading frío y realce de luces • Lightroom',
    imagen: require('../../assets/galeriaimg/imagenxd2.jpg'),
  },
  {
    id: '2',
    titulo: 'Cordillera al Atardecer',
    tema: 'Paisajes',
    editada: true,
    detalles: 'Ajuste de contraste cálido y nitidez HDR',
    imagen: require('../../assets/galeriaimg/imagenxd3.jpg'),
  },
  {
    id: '3',
    titulo: 'Luz Natural en Exterior',
    tema: 'Personal',
    editada: false,
    detalles: 'Captura directa sin filtros ni retoque de color',
    imagen: require('../../assets/galeriaimg/imagenxd1.jpg'),
  },
  {
    id: '4',
    titulo: 'Costa y Horizonte',
    tema: 'Paisajes',
    editada: false,
    detalles: 'Toma original al natural • Sin edición',
    imagen: require('../../assets/galeriaimg/imagenxd4.jpg'),
  },
];

const ANCHO_PANTALLA = Dimensions.get('window').width;
const ANCHO_TARJETA = (ANCHO_PANTALLA - 44) / 2;

export default function GaleriaScreen() {
  const [filtroActivo, setFiltroActivo] = useState<FiltroGaleria>('Todas');
  const [fotoSeleccionada, setFotoSeleccionada] = useState<FotoItem | null>(null);

  const fotosFiltradas = GALERIA_DATA.filter((foto) => {
    if (filtroActivo === 'Todas') return true;
    if (filtroActivo === 'Personal' || filtroActivo === 'Paisajes') {
      return foto.tema === filtroActivo;
    }
    if (filtroActivo === 'Editadas') return foto.editada === true;
    if (filtroActivo === 'Sin Editar') return foto.editada === false;
    return true;
  });

  return (
    <View style={styles.contenedor}>
      <StatusBar barStyle="light-content" />

      {/* PESTAÑAS DE FILTRO */}
      <View style={styles.barraFiltros}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollFiltros}
        >
          {FILTROS.map((filtro) => {
            const activo = filtroActivo === filtro;
            return (
              <TouchableOpacity
                key={filtro}
                style={[styles.tab, activo && styles.tabActivo]}
                onPress={() => setFiltroActivo(filtro)}
              >
                <Text style={[styles.textoTab, activo && styles.textoTabActivo]}>
                  {filtro}
                </Text>
                {activo && <View style={styles.indicadorActivo} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* CUADRÍCULA DE FOTOS (2 COLUMNAS) */}
      <ScrollView contentContainerStyle={styles.scrollGrid} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {fotosFiltradas.map((foto) => (
            <TouchableOpacity
              key={foto.id}
              style={styles.tarjetaFoto}
              activeOpacity={0.85}
              onPress={() => setFotoSeleccionada(foto)}
            >
              <Image source={foto.imagen} style={styles.imagenGrid} />

              {/* ETIQUETA SUPERIOR: EDITADA / ORIGINAL */}
              <View
                style={[
                  styles.badgeEstado,
                  foto.editada ? styles.badgeEditada : styles.badgeOriginal,
                ]}
              >
                <Ionicons
                  name={foto.editada ? 'color-wand' : 'camera-outline'}
                  size={11}
                  color={foto.editada ? '#C7D2FE' : '#CBD5E1'}
                />
                <Text style={styles.textoEstado}>
                  {foto.editada ? 'Editada' : 'Sin editar'}
                </Text>
              </View>

              {/* PIE DE FOTO CON TÍTULO Y CATEGORÍA */}
              <View style={styles.overlayInfo}>
                <Text style={styles.temaTag}>{foto.tema}</Text>
                <Text style={styles.tituloFoto} numberOfLines={1}>
                  {foto.titulo}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* MODAL DE VISTA AMPLIADA AL TOCAR UNA FOTO */}
      <Modal
        visible={!!fotoSeleccionada}
        transparent
        animationType="fade"
        onRequestClose={() => setFotoSeleccionada(null)}
      >
        <View style={styles.modalFondo}>
          <TouchableOpacity
            style={styles.botonCerrar}
            onPress={() => setFotoSeleccionada(null)}
          >
            <Ionicons name="close" size={26} color="#F8FAFC" />
          </TouchableOpacity>

          {fotoSeleccionada && (
            <View style={styles.modalContenido}>
              <Image
                source={fotoSeleccionada.imagen}
                style={styles.imagenAmpliada}
                resizeMode="contain"
              />
              <View style={styles.modalDetalles}>
                <View style={styles.filaTagsModal}>
                  <Text style={styles.tagModalTema}>{fotoSeleccionada.tema}</Text>
                  <Text style={styles.tagModalEstado}>
                    {fotoSeleccionada.editada ? '✨ Con edición' : '📷 Original sin editar'}
                  </Text>
                </View>
                <Text style={styles.modalTitulo}>{fotoSeleccionada.titulo}</Text>
                <Text style={styles.modalDescripcion}>{fotoSeleccionada.detalles}</Text>
              </View>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  barraFiltros: {
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    backgroundColor: '#0B0F19',
  },
  scrollFiltros: {
    paddingHorizontal: 16,
    gap: 20,
  },
  tab: {
    paddingVertical: 14,
    alignItems: 'center',
    position: 'relative',
  },
  tabActivo: {},
  textoTab: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '600',
  },
  textoTabActivo: {
    color: '#F8FAFC',
    fontWeight: '700',
  },
  indicadorActivo: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 3,
    borderRadius: 3,
    backgroundColor: '#6366F1',
  },
  scrollGrid: {
    padding: 16,
    paddingBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  tarjetaFoto: {
    width: ANCHO_TARJETA,
    height: 220,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
    position: 'relative',
  },
  imagenGrid: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badgeEstado: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeEditada: {
    backgroundColor: 'rgba(79, 70, 229, 0.88)',
  },
  badgeOriginal: {
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderWidth: 1,
    borderColor: '#334155',
  },
  textoEstado: {
    color: '#F8FAFC',
    fontSize: 10,
    fontWeight: '700',
  },
  overlayInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(11, 15, 25, 0.82)',
  },
  temaTag: {
    color: '#38BDF8',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  tituloFoto: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  modalFondo: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 17, 0.96)',
    justifyContent: 'center',
    padding: 20,
  },
  botonCerrar: {
    position: 'absolute',
    top: 48,
    right: 20,
    zIndex: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContenido: {
    alignItems: 'center',
  },
  imagenAmpliada: {
    width: '100%',
    height: 400,
    borderRadius: 20,
  },
  modalDetalles: {
    width: '100%',
    backgroundColor: '#111827',
    padding: 18,
    borderRadius: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  filaTagsModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  tagModalTema: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: '700',
  },
  tagModalEstado: {
    color: '#818CF8',
    fontSize: 12,
    fontWeight: '600',
  },
  modalTitulo: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '700',
  },
  modalDescripcion: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
  },
});
