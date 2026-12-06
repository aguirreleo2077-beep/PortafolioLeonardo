import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: { backgroundColor: '#0B0F19' },
          headerTintColor: '#F8FAFC',
          headerShadowVisible: false,
          drawerStyle: { backgroundColor: '#111827', width: 260 },
          drawerActiveTintColor: '#818CF8',
          drawerInactiveTintColor: '#94A3B8',
          drawerActiveBackgroundColor: 'rgba(99, 102, 241, 0.15)',
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: 'Inicio / Perfil',
            title: 'Mi Perfil',
            drawerIcon: ({ color, size }: any) => (
              <Ionicons name="images-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="proyectos"
          options={{
            drawerLabel: 'Proyectos',
            title: 'Proyectos',
            drawerIcon: ({ color, size }: any) => (
              <Ionicons name="images-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="galeria"
          options={{
            drawerLabel: 'Galería',
            title: 'Galería',
            drawerIcon: ({ color, size }: any) => (
              <Ionicons name="images-outline" size={size} color={color} />
            ),
          }}
        />

        <Drawer.Screen
          name="contactos"
          options={{
            drawerLabel: 'Contactos',
            title: 'Contactos',
            drawerIcon: ({ color, size }: any) => (
              <Ionicons name="images-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
