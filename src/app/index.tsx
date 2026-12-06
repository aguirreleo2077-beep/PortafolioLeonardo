import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Image,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function IndexScreen() {
  const router = useRouter();

  const abrirEnlace = (url: string) => {
    Linking.openURL(url).catch((err) => console.error('Error al abrir enlace:', err));
  };

  return (
    <View style={styles.contenedor}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* TARJETA SUPERIOR DE PERFIL */}
        <View style={styles.tarjetaPerfil}>
          <View style={styles.marcoAvatar}>
            <Image
              source={require('../../assets/perfil/mi-foto.jpg')}
              style={styles.avatar}
            />
          </View>

          <Text style={styles.nombre}>Leonardo Aguirre</Text>
          <Text style={styles.usuario}>@aguirreleo • Desarrollador Web & Móvil</Text>

          <View style={styles.bioContenedor}>
            <Text style={styles.bioTexto}>💻 Desarrollo Frontend & React Native</Text>
            <Text style={styles.bioTexto}>🎨 Diseño UI/UX | De código a producto digital</Text>
          </View>

          <View style={styles.filaUbicacion}>
            <View style={styles.itemMeta}>
              <Ionicons name="location-outline" size={14} color="#94A3B8" />
              <Text style={styles.textoMeta}>Lima, Perú</Text>
            </View>
            <View style={styles.itemMeta}>
              <Ionicons name="briefcase-outline" size={14} color="#94A3B8" />
              <Text style={styles.textoMeta}>Disponible</Text>
            </View>
          </View>
        </View>

        {/* LAS 4 CAJAS TEMÁTICAS (BENTO GRID) */}
        <View style={styles.gridCajas}>
          
          {/* FILA 1: DOS CAJAS MEDIANAS */}
          <View style={styles.filaDoble}>
            {/* CAJA 1: EMAIL */}
            <TouchableOpacity
              style={[styles.caja, styles.cajaMedia, styles.cajaEmail]}
              onPress={() => abrirEnlace('mailto:tu-correo@gmail.com')}
            >
              <View style={styles.cabeceraCaja}>
                <View style={styles.iconoBadge}>
                  <Ionicons name="mail" size={20} color="#38BDF8" />
                </View>
                <Ionicons name="open-outline" size={16} color="#94A3B8" />
              </View>
              <View>
                <Text style={styles.tituloCaja}>Email</Text>
                <Text style={styles.subtituloCaja} numberOfLines={1}>
                  tu-correo@gmail.com
                </Text>
              </View>
            </TouchableOpacity>

            {/* CAJA 2: LINKEDIN */}
            <TouchableOpacity
              style={[styles.caja, styles.cajaMedia, styles.cajaLinkedin]}
              onPress={() => abrirEnlace('https://linkedin.com')}
            >
              <View style={styles.cabeceraCaja}>
                <View style={[styles.iconoBadge, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
                  <FontAwesome5 name="linkedin-in" size={18} color="#FFFFFF" />
                </View>
                <Ionicons name="open-outline" size={16} color="#DBEAFE" />
              </View>
              <View>
                <Text style={styles.tituloCaja}>LinkedIn</Text>
                <Text style={[styles.subtituloCaja, { color: '#DBEAFE' }]}>
                  /in/leonardo-aguirre
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* CAJA 3: GITHUB */}
          <TouchableOpacity
            style={[styles.caja, styles.cajaAncha, styles.cajaGithub]}
            onPress={() => abrirEnlace('https://github.com')}
          >
            <View style={styles.cabeceraCaja}>
              <View style={styles.filaIzquierda}>
                <View style={styles.iconoBadge}>
                  <FontAwesome5 name="github" size={22} color="#F8FAFC" />
                </View>
                <View style={styles.botonSeguir}>
                  <Text style={styles.textoSeguir}>Ver repositorios</Text>
                </View>
              </View>
              <Ionicons name="open-outline" size={16} color="#94A3B8" />
            </View>
            <View style={{ marginTop: 12 }}>
              <Text style={styles.tituloCaja}>GitHub</Text>
              <Text style={styles.subtituloCaja}>@aguirreleo2077-beep • Proyectos Web y Móvil</Text>
            </View>
          </TouchableOpacity>

          {/* CAJA 4: IR A PROYECTOS */}
          <TouchableOpacity
            style={[styles.caja, styles.cajaAncha, styles.cajaPortafolio]}
            onPress={() => router.push('/proyectos')}
          >
            <View style={styles.cabeceraCaja}>
              <View style={styles.filaIzquierda}>
                <View style={[styles.iconoBadge, { backgroundColor: 'rgba(99, 102, 241, 0.25)' }]}>
                  <Ionicons name="layers" size={20} color="#818CF8" />
                </View>
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.tituloCaja}>Explorar Proyectos</Text>
                  <Text style={styles.subtituloCaja}>Mira mis trabajos y aplicaciones</Text>
                </View>
              </View>
              <Ionicons name="arrow-forward-circle" size={24} color="#818CF8" />
            </View>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  tarjetaPerfil: {
    backgroundColor: '#111827',
    borderRadius: 28,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 16,
  },
  marcoAvatar: {
    width: 115,
    height: 115,
    borderRadius: 28,
    backgroundColor: '#4F46E5',
    padding: 4,
    marginBottom: 14,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
  },
  nombre: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  usuario: {
    fontSize: 13,
    color: '#818CF8',
    marginTop: 2,
    fontWeight: '500',
  },
  bioContenedor: {
    width: '100%',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
    gap: 6,
  },
  bioTexto: {
    fontSize: 13,
    color: '#CBD5E1',
  },
  filaUbicacion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 14,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  textoMeta: {
    fontSize: 12,
    color: '#94A3B8',
  },
  gridCajas: {
    gap: 12,
  },
  filaDoble: {
    flexDirection: 'row',
    gap: 12,
  },
  caja: {
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
  },
  cajaMedia: {
    flex: 1,
    height: 130,
    justifyContent: 'space-between',
  },
  cajaAncha: {
    width: '100%',
  },
  cajaEmail: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  cajaLinkedin: {
    backgroundColor: '#1D4ED8',
    borderColor: '#2563EB',
  },
  cajaGithub: {
    backgroundColor: '#0F172A',
    borderColor: '#334155',
  },
  cajaPortafolio: {
    backgroundColor: '#1E1B4B',
    borderColor: '#312E81',
  },
  cabeceraCaja: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filaIzquierda: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconoBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  botonSeguir: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 10,
  },
  textoSeguir: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
  },
  tituloCaja: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  subtituloCaja: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
});
