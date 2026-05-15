import React from 'react';
import { View, Text, Button } from 'react-native';
import { MenuItem } from './MenuItem';

type Props = {
  item: MenuItem;
  onRemove?: () => void;
};

export default function MenuItemCard({ item, onRemove }: Props) {
  return (
    <View>
      <Text>{item.name} ({item.course}) - R{item.price}</Text>
      <Text>{item.description}</Text>
      {onRemove && <Button title="Remove" onPress={onRemove} />}
    </View>
  );
}