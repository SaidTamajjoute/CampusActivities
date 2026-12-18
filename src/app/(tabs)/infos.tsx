
import { View, Text, StyleSheet } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Informations</Text>

      <View style={styles.card}>

        <Text style={styles.label}>Établissement</Text>
        <Text style={styles.value}>
          Faculté des Sciences Appliquées
        </Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Module</Text>
        <Text style={styles.value}>IAIL S5</Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Application</Text>
        <Text style={styles.value}>CampusActivités</Text>

        <View style={styles.separator} />

        <Text style={styles.label}>Stockage des données</Text>
        <Text style={styles.value}>
          Les données sont stockées localement.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    padding: 20,
    paddingTop: 30,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#173B65',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: '#1976D2',
  },

  label: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: 'bold',
    marginBottom: 7,
  },

  value: {
    fontSize: 16,
    color: '#333333',
  },

  separator: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 16,
  },

});
