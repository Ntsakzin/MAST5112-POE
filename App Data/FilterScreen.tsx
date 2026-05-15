import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import MenuItemCard from './MenuItemsCard';
import { MenuItem } from './MenuItem';

type Props = {
  menu: MenuItem[];
};

export default function FilterScreen({ menu }: Props) {
  const [selectedCourse, setSelectedCourse] = useState('Starters');
  const filtered = menu.filter(item => item.course === selectedCourse);

  return (
    <View>
      <Picker selectedValue={selectedCourse} onValueChange={setSelectedCourse}>
        <Picker.Item label="Starters" value="Starters" />
        <Picker.Item label="Mains" value="Mains" />
        <Picker.Item label="Dessert" value="Dessert" />
      </Picker>

      <FlatList
        data={filtered}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <MenuItemCard item={item} />}
      />
    </View>
  );
}