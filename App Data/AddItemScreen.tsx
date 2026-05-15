import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import type { MenuItem } from './MenuItem';

type Props = {
  onAdd: (item: MenuItem) => void;
};

export default function AddItemScreen({ onAdd }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<'Starters' | 'Mains' | 'Dessert'>('Starters');
  const [price, setPrice] = useState('');

  const handleAdd = () => {
    onAdd({ name, description, course , price: parseFloat(price) });
    setName('');
    setDescription('');
    setPrice('');
  };

  return (
    <View>
      <TextInput placeholder="Dish Name" value={name} onChangeText={setName} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} />
      <Picker
        selectedValue={course}
        onValueChange={(value) => setCourse(value as 'Starters' | 'Mains' | 'Dessert')}
      >
        <Picker.Item label="Starters" value="Starters" />
        <Picker.Item label="Mains" value="Mains" />
        <Picker.Item label="Dessert" value="Dessert" />
      </Picker>
      <TextInput placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" />
      <Button title="Add" onPress={handleAdd} />
    </View>
  );
}