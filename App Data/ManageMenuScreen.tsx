import React from 'react';
import { FlatList } from 'react-native';
import MenuItemCard from './MenuItemsCard';
import { MenuItem } from './MenuItem';

type Props = {
  menu: MenuItem[];
  onRemove: (index: number) => void;
};

export default function ManageMenuScreen({ menu, onRemove }: Props) {
  return (
    <FlatList
      data={menu}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <MenuItemCard item={item} onRemove={() => onRemove(index)} />
      )}
    />
  );
}