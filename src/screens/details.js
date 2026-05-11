import React from 'react';
import {
  Alert,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const Details = ({ route, navigation }) => {
  const { product } = route.params;
  const [favorites, setfavorites] = React.useState([]);
  const [cartItems, setCartItems] = React.useState([]);

  const handleAddToCart = (item) => {
    Alert.alert('Added to cart', `${item.name} was added to your cart.`);
    let cartArr = [...cartItems, item];
    setCartItems(cartArr);
    navigation.navigate('Cart', { products: cartArr });
  };

  const handleFavorite = (item) => {
    Alert.alert('Added to favorites', `${item.name} was added to favorites.`);
    let favoritesArr = [...favorites, item];
    setfavorites(favoritesArr);
    navigation.navigate('Favorites', { products: favoritesArr });
  };

  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.container}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.link }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleFavorite(product)}
            >
              <Text style={styles.actionIcon}>♡</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.cartButton]}
              onPress={() => handleAddToCart(product)}
            >
              <Text style={styles.actionIcon}>🛒</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.viewRow}>
            <TouchableOpacity
              style={styles.viewButton}
              onPress={() => navigation.navigate('Cart', { products: cartItems })}
            >
              <Text style={styles.viewButtonText}>View Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.viewButton}
              onPress={() => navigation.navigate('Favorites', { products: favorites })}
            >
              <Text style={styles.viewButtonText}>View Favorites</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 12,
  },

  image: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    padding: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ff6b6b',
    marginBottom: 12,
  },
  viewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  viewButton: {
    flex: 1,
    backgroundColor: '#1a73e8',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  viewButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  card: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  actionButton: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cartButton: {
    backgroundColor: '#ff6b6b',
    borderColor: '#ff6b6b',
  },
  actionIcon: {
    fontSize: 22,
    color: '#333',
  },
});

export default Details;
