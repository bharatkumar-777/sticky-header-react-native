import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SimpleHeaderProps {
  title?: string;
}

export const SimpleHeader: React.FC<SimpleHeaderProps> = ({ title = "My App" }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#6366f1',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});
