import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

interface ListItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

interface ListWithImagesProps {
  data?: ListItem[];
  onItemPress?: (item: ListItem) => void;
}

// Sample data with placeholder images
const defaultData: ListItem[] = [
  {
    id: '1',
    title: 'Beautiful Mountain',
    description: 'A stunning view of snow-capped mountains during sunset',
    imageUrl: 'https://picsum.photos/300/200?random=1',
  },
  {
    id: '2',
    title: 'Ocean Waves',
    description: 'Peaceful ocean waves crashing on a sandy beach',
    imageUrl: 'https://picsum.photos/300/200?random=2',
  },
  {
    id: '3',
    title: 'Forest Trail',
    description: 'A winding path through a lush green forest',
    imageUrl: 'https://picsum.photos/300/200?random=3',
  },
  {
    id: '4',
    title: 'City Skyline',
    description: 'Modern city skyline illuminated at night',
    imageUrl: 'https://picsum.photos/300/200?random=4',
  },
  {
    id: '5',
    title: 'Desert Landscape',
    description: 'Vast desert with rolling sand dunes',
    imageUrl: 'https://picsum.photos/300/200?random=5',
  },
  {
    id: '6',
    title: 'Flower Garden',
    description: 'Colorful flowers blooming in a garden',
    imageUrl: 'https://picsum.photos/300/200?random=6',
  },
  {
    id: '7',
    title: 'River Valley',
    description: 'A serene river flowing through a valley',
    imageUrl: 'https://picsum.photos/300/200?random=7',
  },
  {
    id: '8',
    title: 'Autumn Leaves',
    description: 'Golden autumn leaves on trees',
    imageUrl: 'https://picsum.photos/300/200?random=8',
  },
  {
    id: '9',
    title: 'Starry Night',
    description: 'Stars twinkling in the clear night sky',
    imageUrl: 'https://picsum.photos/300/200?random=9',
  },
  {
    id: '10',
    title: 'Waterfall',
    description: 'A powerful waterfall cascading down rocks',
    imageUrl: 'https://picsum.photos/300/200?random=10',
  },
];

const { width } = Dimensions.get('window');

export const ListWithImages: React.FC<ListWithImagesProps> = ({
  data = defaultData,
  onItemPress,
}) => {
  const renderItem = ({ item }: { item: ListItem }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => onItemPress?.(item)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContainer}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  itemContainer: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  image: {
    width: width - 30,
    height: 200,
    resizeMode: 'cover',
  },
  textContainer: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
