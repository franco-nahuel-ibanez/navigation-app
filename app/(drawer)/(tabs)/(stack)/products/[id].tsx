import { products } from '@/store/product.store';
import { Redirect, useLocalSearchParams, useNavigation } from 'expo-router';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';

const ProductScreen = () => {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation()

  const product = products.find(p => p.id === id)

  useEffect(() => {
    navigation.setOptions({
      title: product?.title ?? "Producto"
    })
  }, [product, navigation])


  if (!product) {
    return <Redirect href={"/home"} />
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