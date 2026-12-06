import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import {
    Alert,
    Linking,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ContactosScreen() {
  const [copiado, setCopiado] = useState(false);
  const correo = 'tu-correo@gmail.com'; // Cámbialo por tu correo real

  const abrirEnlace = (url: string) => {
    Linking.openURL(url).catch(() =>
      Alert.alert('Error', 'No se pudo abrir el enlace en este dispositivo.')
    );
  };

  const copiarCorreo = async () => {
    await Clipboard.setStringAsync(correo);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <View style={styles.contenedor}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        
        {/* CABECERA */}
        <View style={styles.tarjetaHeader}>
          <View style={styles.iconoPrincipal}>
            <Ionicons name="chatbubbles" size={28} color="#818CF8" />
          </View>
          <Text style={styles.titulo}>Trabajemos Juntos</Text>
          <Text style={styles.subtitulo}>
            ¿Tienes un proyecto de diseño, edición o desarrollo en mente? Escríbeme por cualquiera de mis canales.
          </Text>
        </View>

        {/* TARJETA DE CORREO DIRECTO + COPIAR */}
        <View style={styles.tarjetaCorreo}>
          <View style={styles.infoCorreo}>
            <Text style={styles.etiquetaCorreo}>CORREO ELECTRÓNICO</Text>
            <Text style={styles.textoCorreo}>{correo}</Text>
          </View>

          <View style={styles.botonesCorreo}>
            <TouchableOpacity
              style={styles.botonEnviar}
              onPress={() => abrirEnlace(`mailto:${correo}?subject=Consulta%20de%20Proyecto`)}
            >
              <Ionicons name="send" size={16} color="#FFFFFF" />
              <Text style={styles.textoBotonEnviar}>Enviar mensaje</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botonCopiar} onPress={copiarCorreo}>
              <Ionicons
                name={copiado ? 'checkmark-circle' : 'copy-outline'}
                size={18}
                color={copiado ? '#38BDF8' : '#CBD5E1'}
              />
              <Text style={[styles.textoBotonCopiar, copiado && { color: '#38BDF8' }]}>
                {copiado ? 'Copiado' : 'Copiar'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* LISTA DE REDES SOCIALES */}
        <Text style={styles.tituloSeccion}>Redes y Plataformas</Text>

        <View style={styles.listaRedes}>
          {/* WHATSAPP */}
          <TouchableOpacity
            style={styles.botonRed}
            onPress={() => abrirEnlace('https://wa.me')}
          >
            <View style={[styles.badgeRed, { backgroundColor: 'rgba(34, 197, 94, 0.15)' }]}>
              <FontAwesome5 name="whatsapp" size={20} color="#4ADE80" />
            </View>
            <View style={styles.textoRedContenedor}>
              <Text style={styles.nombreRed}>WhatsApp</Text>
              <Text style={styles.usuarioRed}>Respuesta rápida • Chat directo</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          {/* INSTAGRAM */}
          <TouchableOpacity
            style={styles.botonRed}
            onPress={() => abrirEnlace('https://instagram.com')}
          >
            <View style={[styles.badgeRed, { backgroundColor: 'rgba(236, 72, 153, 0.15)' }]}>
              <FontAwesome5 name="instagram" size={20} color="#F472B6" />
            </View>
            <View style={styles.textoRedContenedor}>
              <Text style={styles.nombreRed}>Instagram</Text>
              <Text style={styles.usuarioRed}>@aguirreleo • Fotografía y diseños</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          {/* GITHUB */}
          <TouchableOpacity
            style={styles.botonRed}
            onPress={() => abrirEnlace('https://github.com')}
          >
            <View style={[styles.badgeRed, { backgroundColor: 'rgba(148, 163, 184, 0.15)' }]}>
              <FontAwesome5 name="github" size={20} color="#F8FAFC" />
            </View>
            <View style={styles.textoRedContenedor}>
              <Text style={styles.nombreRed}>GitHub</Text>
              <Text style={styles.usuarioRed}>@aguirreleo2077-beep • Repositorios</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          {/* LINKEDIN */}
          <TouchableOpacity
            style={styles.botonRed}
            onPress={() => abrirEnlace('https://linkedin.com')}
          >
            <View style={[styles.badgeRed, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <FontAwesome5 name="linkedin-in" size={19} color="#60A5FA" />
            </View>
            <View style={styles.textoRedContenedor}>
              <Text style={styles.nombreRed}>LinkedIn</Text>
              <Text style={styles.usuarioRed}>/in/leonardo-aguirre • Perfil profesional</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* PIE DE PÁGINA */}
        <Text style={styles.footer}>© 2026 Leonardo Aguirre • Lima, Perú</Text>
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
  tarjetaHeader: {
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 16,
  },
  iconoPrincipal: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(99, 102, 241, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  subtitulo: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  tarjetaCorreo: {
    backgroundColor: '#1E1B4B',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: '#312E81',
    marginBottom: 24,
  },
  infoCorreo: {
    marginBottom: 14,
  },
  etiquetaCorreo: {
    fontSize: 11,
    fontWeight: '700',
    color: '#818CF8',
    letterSpacing: 0.8,
  },
  textoCorreo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 4,
  },
  botonesCorreo: {
    flexDirection: 'row',
    gap: 10,
  },
  botonEnviar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#4F46E5',
    paddingVertical: 11,
    borderRadius: 14,
  },
  textoBotonEnviar: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  botonCopiar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#0F172A',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },
  textoBotonCopiar: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
  },
  tituloSeccion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#94A3B8',
    marginBottom: 12,
    marginLeft: 4,
  },
  listaRedes: {
    gap: 12,
  },
  botonRed: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  badgeRed: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoRedContenedor: {
    flex: 1,
    marginLeft: 14,
  },
  nombreRed: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  usuarioRed: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  footer: {
    textAlign: 'center',
    color: '#475569',
    fontSize: 12,
    marginTop: 28,
  },
});
