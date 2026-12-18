
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';

import { activites } from '../../data/activites';
import CarteActivite from '../../components/CarteActivite';

export default function Activites() {

  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const resultats = activites.filter((a) => {

    const conditionCategorie =
      !categorie || a.type === categorie;

    const conditionDisponible =
      disponibles !== '1' || a.capacite - a.inscrits > 0;

    return conditionCategorie && conditionDisponible;
  });

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Liste des activités
      </Text>

      <Text style={styles.subtitle}>
        {resultats.length} activité(s) trouvée(s)
      </Text>

      <FlatList
        data={resultats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() =>
              router.push({
                pathname: '/activites/[id]',
                params: { id: item.id },
              })
            }
          >
            <CarteActivite activite={item} />
          </Pressable>
        )}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité trouvée.
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#173B65',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 20,
  },

  list: {
    paddingBottom: 20,
  },

  item: {
    borderRadius: 12,
  },

  separator: {
    height: 14,
  },

  empty: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666666',
    marginTop: 40,
  },
});
