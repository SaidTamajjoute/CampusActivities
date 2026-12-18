
import { View, Text, StyleSheet } from 'react-native';
import { Activite } from '../data/activites';

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {

  const placesRestantes = activite.capacite - activite.inscrits;

  const complete = placesRestantes === 0;

  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        {activite.titre}
      </Text>

      <Text style={styles.category}>
        Catégorie : {activite.type}
      </Text>

      <View style={styles.info}>
        <Text style={styles.label}>Places restantes</Text>

        <Text style={styles.number}>
          {placesRestantes}
        </Text>
      </View>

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
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: '#1976D2',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#173B65',
    marginBottom: 10,
  },

  category: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 15,
  },

  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  label: {
    fontSize: 15,
    color: '#333333',
  },

  number: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976D2',
  },

  statusContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },

  available: {
    backgroundColor: '#E1F5E8',
  },

  complete: {
    backgroundColor: '#FCE4E4',
  },

  status: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222222',
  },

});
