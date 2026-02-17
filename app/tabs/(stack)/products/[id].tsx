import { products } from '@/store/product.store';
import { Redirect, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

const ProductScreen = () => {

  const { id } = useLocalSearchParams();

  const product = products.find(p => p.id === id)

  if (!product) {
    return <Redirect href={"/tabs/(stack)/home"} />
  }

  return (
    <View className='px-5 mt-2'>
      <Text className='font-work-black text-2xl text-center mb-4'>{product.title}</Text>
      <Text>{product.description}</Text>
      <Text className='mt-2 font-work-black'>${product.price}</Text>
    </View>
  )
}

export default ProductScreen