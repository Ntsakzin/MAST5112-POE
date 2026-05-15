import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import "@react-navigation/native"

import HomeScreen from './HomeScreen';
import AddItemScreen from './AddItemScreen';
import ManageMenuScreen from './ManageMenuScreen';
import FilterScreen from './FilterScreen';
import { MenuItem } from './MenuItem';

const Stack = createStackNavigator();

export default function App() {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  const addItem = (item: MenuItem) => {
    setMenu([...menu, item]);
  };

  const removeItem = (index: number) => {
    const updated = [...menu];
    updated.splice(index, 1);
    setMenu(updated);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home">
          {props => <HomeScreen {...props} menu={menu} />}
        </Stack.Screen>
        <Stack.Screen name="AddItem">
          {props => <AddItemScreen {...props} onAdd={addItem} />}
        </Stack.Screen>
        <Stack.Screen name="ManageMenu">
          {props => <ManageMenuScreen {...props} menu={menu} onRemove={removeItem} />}
        </Stack.Screen>
        <Stack.Screen name="Filter">
          {props => <FilterScreen {...props} menu={menu} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
