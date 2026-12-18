
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { activites } from '../../data/activites';

export default function Accueil() {

  const total = activites.length;

  const completes = activites.filter(
    (a) => a.capacite - a.inscrits === 0
  ).length;

  const disponibles = total - completes;

  const places = activites.reduce(
    (somme, a) => somme + (a.capacite - a.inscrits),
    0
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>CampusActivités</Text>
      <Text style={styles.subtitle}>
        Bienvenue sur votre espace activités
      </Text>

      <View style={styles.statsContainer}>

        <View style={styles.card}>
          <Text style={styles.number}>{total}</Text>
          <Text style={styles.label}>Activités</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{places}</Text>
          <Text style={styles.label}>Places restantes</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{completes}</Text>
          <Text style={styles.label}>Complètes</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{disponibles}</Text>
          <Text style={styles.label}>Disponibles</Text>
        </View>

      </View>

      <Text style={styles.sectionTitle}>Découvrir les activités</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/activites')}
      >
        <Text style={styles.buttonText}>Toutes les activités</Text>
      </Pressable>

      <Pressable
        style={styles.buttonSecondary}
        onPress={() =>
          router.push({
            pathname: '/activites',
            params: {
              categorie: 'atelier',
              disponibles: '1',
            },
          })
        }
      >
        <Text style={styles.buttonText}>Ateliers disponibles</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F6FA',
    padding: 20,
    paddingTop: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#173B65',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 30,
  },

  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 30,
  },

  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },

  number: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },

  label: {
    fontSize: 14,
    color: '#333333',
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#173B65',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#1976D2',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },

  buttonSecondary: {
    backgroundColor: '#245B8F',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
