import React from 'react';
import {
  Alert,
  FlatList,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import ProductCard from '../components/ProductCard';


const Home = ({ navigation }) => {
  const data = [
    {
      id: 1,
      title: 'Flower Pots',
      name: 'Flower Pot',
      link: 'https://market99.com/cdn/shop/files/WW10005277-1.1.jpg?v=1750762707&width=848',
      price: 2.99,
    },
    {
      id: 2,
      title: 'Wall Arts',
      name: 'Wall Art',
      link: 'https://i.ytimg.com/vi/SHKgxulu4jw/maxresdefault.jpg',
      price: 1.99,
    },
    {
      id: 3,
      title: 'Wall Crafts',
      name: 'Wall Craft',
      link: 'https://i.pinimg.com/474x/87/49/e0/8749e0584916cdb51fb1aa75e948173e.jpg',
      price: 3.49,
    },
    {
      id: 4,
      title: 'Decorative Items',
      name: 'Decorative Vase',
      link: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500',
      price: 4.99,
    },
    {
      id: 5,
      title: 'Plant Stands',
      name: 'Plant Stand',
      link: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500',
      price: 5.99,
    },
  ];

  const handleCardPress = (item) => {
    navigation.navigate('Details', { product: item });
  };

  const renderCard = ({ item }) => (
    <ProductCard
      id={item.id}
      title={item.title}
      name={item.name}
      image={item.link}
      price={item.price}
      onPress={() => handleCardPress(item)}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>
          All India Free Delivery | Lowest Price | Minimum Order Rs.300
        </Text>
        <Text style={styles.subtitle}>Shop By Categories</Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  headerContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  listContent: {
    paddingVertical: 12,
  },
});