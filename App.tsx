import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  View, 
  SafeAreaView,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';

import { SimpleHeader } from './components/SimpleHeader';
import { StickySearchHeader } from './components/StickySearchHeader';
import { ListWithImages } from './components/ListWithImages';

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

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Sticky Search Header - This stays at the top */}
      {/* <StickySearchHeader
        scrollY={scrollY}
        onSearch={handleSearch}
        placeholder="Search images..."
      /> */}
      
      {/* Scrollable Content - Simple Header scrolls with content */}
      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[1]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        {/* Simple Header is now inside the ScrollView so it scrolls away */}
        <SimpleHeader title="Sticky Header Demo" />
        <StickySearchHeader
          scrollY={scrollY}
          onSearch={handleSearch}
          placeholder="Search images..."
        />
        <ListWithImages onItemPress={handleItemPress} />

      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    // paddingTop: 80, // Space for the sticky header
  },
});
