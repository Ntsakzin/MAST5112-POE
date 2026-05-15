import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { averagePriceByCourse } from './calculation';
import MenuItemCard from './MenuItemsCard';
import { MenuItem } from './MenuItem';

type RootStackParamList = {
  AddItem: undefined;
  ManageMenu: undefined;
  Filter: undefined;
};

type Props = {
  menu: MenuItem[];
};

export default function HomeScreen({ menu }: Props) {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <View> 
      <Text>Total Items: {menu.length}</Text>
      <Text>Average Starters: R{averagePriceByCourse(menu, 'Starters')}</Text>
      <Text>Average Mains: R{averagePriceByCourse(menu, 'Mains')}</Text>
      <Text>Average Dessert: R{averagePriceByCourse(menu, 'Dessert')}</Text>

      <Button title="Add Item" onPress={() => navigation.navigate('AddItem')} />
      <Button title="Manage Menu" onPress={() => navigation.navigate('ManageMenu')} />
      <Button title="Filter" onPress={() => navigation.navigate('Filter')} />

      <FlatList
        data={menu}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <MenuItemCard item={item} />}
      />
    </View>
  );
}