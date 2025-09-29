import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  View, 
  SafeAreaView,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';

import { SimpleHeader } from './components/SimpleHeader';
import { StickySearchHeader } from './components/StickySearchHeader';
import { ListWithImages } from './components/ListWithImages';

const { width } = Dimensions.get('window');

// Sample data from ListWithImages
const defaultData = [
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

export default function App() {
  const scrollY = useSharedValue(0);
  const [searchText, setSearchText] = useState('');

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const handleSearch = (text: string) => {
    setSearchText(text);
    // You can implement search filtering logic here
    console.log('Searching for:', text);
  };

  const handleItemPress = (item: any) => {
    console.log('Item pressed:', item.title);
    // Handle item press logic here
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    // Render SimpleHeader as first item
    if (index === 0) {
      return <SimpleHeader title="Sticky Header Demo" />;
    }
    // Render StickySearchHeader as second item
    if (index === 1) {
      return (
        <StickySearchHeader
          scrollY={scrollY}
          onSearch={handleSearch}
          placeholder="Search images..."
        />
      );
    }
    // Render list items (adjust index by -2 to account for headers)
    const listItem = defaultData[index - 2];
    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => handleItemPress(listItem)}
        activeOpacity={0.7}
      >
        <Image source={{ uri: listItem.imageUrl }} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{listItem.title}</Text>
          <Text style={styles.description}>{listItem.description}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // Create data array that includes headers + list items
  const flatListData = [
    { id: 'header', type: 'header' },
    { id: 'search', type: 'search' },
    ...defaultData,
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <Animated.FlatList
        data={flatListData}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id || index.toString()}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[1]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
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
