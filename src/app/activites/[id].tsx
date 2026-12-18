
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';
import { activites } from '../../data/activites';

export default function DetailActivite() {

  const { id } = useLocalSearchParams<{ id: string }>();

  const activite = activites.find((a) => a.id === id);

  const retour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/activites');
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>
            Activité introuvable
          </Text>

          <Pressable style={styles.button} onPress={retour}>
            <Text style={styles.buttonText}>Retour</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const placesRestantes = activite.capacite - activite.inscrits;
  const complete = placesRestantes === 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>
          {activite.titre}
        </Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Catégorie</Text>
        <Text style={styles.value}>{activite.type}</Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Lieu</Text>
        <Text style={styles.value}>{activite.lieu}</Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{activite.description}</Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Capacité</Text>
        <Text style={styles.value}>{activite.capacite}</Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Inscrits</Text>
        <Text style={styles.value}>{activite.inscrits}</Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Places restantes</Text>
        <Text style={styles.number}>{placesRestantes}</Text>

        <View
          style={[
            styles.statusContainer,
            complete ? styles.complete : styles.available,
          ]}
        >
          <Text style={styles.status}>
            {complete ? 'Complet' : 'Disponible'}
          </Text>
        </View>

      </View>

      <Pressable style={styles.button} onPress={retour}>
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: '#F4F6FA',
    padding: 20,
    paddingTop: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: '#1976D2',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#173B65',
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 6,
  },

  value: {
    fontSize: 16,
    color: '#333333',
  },

  number: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1976D2',
  },

  separator: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 15,
  },

  statusContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },

  available: {
    backgroundColor: '#E1F5E8',
  },

  complete: {
    backgroundColor: '#FCE4E4',
  },

  status: {
    fontWeight: 'bold',
    color: '#222222',
  },

  button: {
    backgroundColor: '#1976D2',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
